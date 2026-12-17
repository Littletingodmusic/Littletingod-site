'use strict'
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),bg=new Image()
bg.src='canyon.webp'
const spans=[[-550,395],[490,760],[879,1150],[1280,1580],[1712,2330]],goal=1970,speed=165,gravity=880,launch=460,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,z,deck,cam=0,t=0,state='start',x=96,y=0,vy=0,foot=0,attempt=1,bridges=new Set(),clock=0,failure=0,buffer=0,streak=0,ctx,sound=false,best=0,rounds=0,last=performance.now(),jumped=false
try{best=+localStorage.spBest||0;rounds=+localStorage.spWins||0}catch{}
const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
function resize(){let d=Math.min(2,devicePixelRatio);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0);z=Math.min(h/520,w/458,1.85);deck=h*.661}
resize();window.onresize=resize
function tone(f,len=.45,wait=0,vol=.055,type='sine'){
 if(!sound||!ctx)return
 let o=ctx.createOscillator(),v=ctx.createGain(),a=ctx.currentTime+wait;o.type=type;o.frequency.value=f;o.connect(v);v.connect(ctx.destination);v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(vol,a+.018);v.gain.exponentialRampToValueAtTime(.0001,a+len);o.start(a);o.stop(a+len+.05)
}
function chord(notes){notes.forEach((n,i)=>tone(n,1.6,.11*i))}
$('sound').onclick=()=>{sound=!sound;if(sound){ctx??=new AudioContext();ctx.resume();chord([146.83,220,293.66,440])}else ctx?.suspend();$('sound').textContent=sound?'Sound on':'Sound off'}
function mode(s){
 state=s;clock=0
 let live=['run','fall','pause','meet'].includes(s)
 $('stats').hidden=$('meter').hidden=!live;$('card').hidden=live;$('menu').hidden=live;$('pause').hidden=s!=='run';$('quote').textContent=''
 $('action').hidden=s==='fall';$('hint').hidden=false
 $('action').textContent=({start:'Start crossing　→',run:'Jump　↑',pause:'Resume　▷',meet:'Share the load',win:'Cross again　↻'})[s]||''
 $('hint').textContent=({start:'Tap to jump when the stones light up.',run:'Tap anywhere to jump',fall:'The aqueduct remembers.',pause:'The frog is waiting.',meet:'Ava holds out her hand.',win:'Watch the song or try crossing without a fall.'})[s]||''
 if(s==='pause')$('quote').textContent='Take a breath.'
 if(s==='meet')$('quote').textContent='“You can give me some of that, you know.”'
 if(s==='win'){
  rounds++;best=best?Math.min(best,attempt):attempt;try{localStorage.spBest=best;localStorage.spWins=rounds}catch{}
  $('kicker').textContent='Save Point　 /　 '+attempt+' '+(attempt===1?'life':'lives')+'　 /　 Best '+best
  document.querySelector('h1').textContent='Half the weight.'
  $('story').textContent=attempt===1?'Jenkins crossed without falling. He still let Ava carry half.':'Every time he fell, he made the crossing a little easier for whoever came next.'
  if(attempt===1)$('hint').textContent='A perfect crossing. Even the frog is impressed.'
  chord([146.83,220,293.66,369.99,440,587.33])
 }
}
function updateStats(){$('tries').textContent='Life '+String(attempt).padStart(2,'0');$('stones').textContent=bridges.size+' remembered '+(bridges.size===1?'span':'spans')}
function active(){return state==='run'||state==='fall'}
function reset(){x=96;y=vy=foot=cam=buffer=0;attempt=1;bridges.clear();jumped=false;mode('run');updateStats();chord([146.83,293.66]);if(rounds)$('quote').textContent='The frog saved your spot.'}
function act(){
 if(state==='start'||state==='win')reset()
 else if(state==='pause')mode('run')
 else if(state==='meet')mode('win')
 else if(state==='run')buffer=.50
}
$('action').onclick=act;$('pause').onclick=()=>mode('pause')
$('game').onpointerdown=e=>{if(e.target.closest('button,a')||e.button)return;if(state==='run'){e.preventDefault();act()}}
const book=document.querySelector('dialog');let page=0
function sheet(n){page=(n+3)%3;$('sheet').src=['jenkins.webp','sketches.webp','ava.webp'][page];$('caption').textContent=['01　Jenkins','02　The fall','03　Ava'][page];$('sheet').alt=$('caption').textContent}
$('art').onclick=()=>{sheet(0);book.showModal()};$('close').onclick=()=>book.close();$('next').onclick=()=>sheet(page+1);$('prev').onclick=()=>sheet(page-1)
document.onkeydown=e=>{if(book.open||e.repeat)return;if(['Space','ArrowUp'].includes(e.code)){e.preventDefault();act()}if(e.code==='Escape'&&['run','pause'].includes(state))mode(state==='run'?'pause':'run')}
document.onvisibilitychange=()=>{if(document.hidden&&state==='run')mode('pause')}
function floorAt(px){return spans.findIndex(([a,b],i)=>px>=a&&px<=(bridges.has(i)?spans[i+1][0]:b))}
function ready(){if(foot<0||foot>=4||bridges.has(foot)||y<0)return false
 let left=spans[foot][1]-x;return left>=0&&left<=speed*launch*2/gravity-(spans[foot+1][0]-spans[foot][1])-2}
function tick(dt){
 if(state==='pause')return
 t+=dt;clock+=dt
 if(!active())return
 if(state==='fall'){
  vy+=gravity*dt;y+=vy*dt;x+=dt*53
  if(clock>1.45){attempt++;bridges.add(failure);x=spans[failure][1]-150;vy=y=buffer=0;foot=failure;mode('run');updateStats();chord([220,329.63,440]);$('quote').textContent=['“I kept that one for you.”','“Try the new stone.”','“I saw nothing.”','“Nearly there, Jenkins.”'][failure]}
  return
 }
 if(clock>1.38)$('quote').textContent=''
 if(buffer>0&&y===0&&foot>=0&&(foot===4||bridges.has(foot)||ready()||spans[foot][1]-x>95)){vy=-launch;buffer=0;tone(293.66);tone(440,.32,.08)}
 buffer-=dt
 let prev=y;x+=dt*speed;y+=vy*dt+gravity*dt*dt/2;vy+=gravity*dt
 let under=floorAt(x)
 if(under>=0&&prev<=0&&y>=0&&vy>=0){if(prev<0){tone(110,.3);tone(329.63,.5,.03)}y=vy=0;foot=under}
 if(y>0&&under<0){failure=spans.findIndex(([a,b],i)=>x>b&&x<spans[i+1]?.[0]);mode('fall');$('quote').textContent=['“That was a short walk.”','“Heavy, is it?”','“One more?”','“I’ll tell Ava you’re coming.”'][failure];tone(164,.6);tone(98,.8,.2)}
 if(x>=goal){x=goal;y=vy=0;mode('meet');chord([220,277,330])}
 let cue=ready();if(cue!==jumped){jumped=cue;if(cue)tone(659,.23,0,.04)}
 $('action').style.background=cue?'#93ffec':'';$('action').style.boxShadow=cue?'0 0 34px #58ffe8':''
 $('fill').style.width=(x/goal*100)+'%'
}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fill()}
function line(x,y,u,v,c,l=2){g.beginPath();g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function poly(points,c){g.fillStyle=c;g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.closePath();g.fill()}
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,a)}
function stone(a,b,i){
 let count=Math.ceil((b-a)/45),width=(b-a)/count
 for(let j=0;j<count;j++){
  let k=a+j*width;if(k<cam-60||k>cam+w/z+60)continue
  let d=12+10*Math.abs(Math.sin(j*131+i)),lit=ready()&&foot===i&&j>=count-2
  rect(k,0,width,d,'#192027');rect(k,3,width-2,d-5,j%2?'#695443':'#484043');rect(k+2,4,width-6,4,'#997456')
  poly([k,0,k+6,-5,k+width,-5,k+width,0],lit?'#96fff5':'#d7ac72')
  rect(k,0,width,2,lit?'#fff':'#f3d5a3')
  if(j%3===0)for(let l=0;l<6;l++)rect(k+l*5,7,3,4+Math.sin(l*j)*5,'#586449')
 }
 if(i<4){
 let end=b,spread=spans[i+1][0]-b
 if(bridges.has(i)){for(let u=0;u<spread;u+=18){rect(b+u,0,17,9,'#21887f');rect(b+u,-2,17,3,'#99fff3');glow(b+u,2,22,'#6afffd65')}}
 else {let start=b-(speed*launch*2/gravity-spread-2)
 rect(start,-5,b-start,4,'#ffb458');let c=ready()?'#adfff4':'#ffbb5f';glow(b-8,-18,26,c+'88');line(b-13,-15,b-8,-21,c);line(b-8,-21,b-3,-15,c)}
 }
}
function frog(px,py){
 g.save();g.translate(px,py);g.scale(1,1+.065*Math.sin(4*t))
 oval(0,-3,14,4,'#17262b');oval(0,-8,11,8,'#94ad41');oval(0,-6,8,4,'#f2cc6c')
 for(let j of [-6,6]){oval(j,-14,5,5,'#a1be52');oval(j,-14,3,3,'#fff6c3');oval(j+clamp((x-px)/25,-1.8,1.8),-14,1.35,1.9,'#03191d')}
 line(-3,-7,3,-7,'#332924',1);g.restore()
}
function person(px,py,ava=false){
 g.save();g.translate(px,py);if(ava)g.scale(-1,1.07)
 let run=!ava&&state==='run'&&y===0,step=run?Math.sin(t*14):0
 if(state==='fall'&&!ava)g.rotate(clock*4)
 let coat=ava?'#2d7978':'#955532',shade='#171514',hair=ava?'#207773':'#bb5125'
 for(let j of [-1,1]){
 let leg=step*12*j+(py<0?j*10:0),rise=run?Math.max(0,Math.cos(t*14)*j*9):0
 line(j*4,-31,leg,-6-rise,shade,11);line(j*4,-30,leg,-10-rise,'#57433a',6);line(leg-3,-4-rise,leg+7,-4-rise,'#241d19',8)
 }
 g.translate(0,-Math.abs(step)*3+Math.sin(t*3)*1.5)
 if(ava)poly([-9,-68,-19,-61,-22,-30,-27,-17,-4,-30,4,-60],'#153f46')
 poly([-9,-52,7,-54,16,-25,-17,-23],shade);poly([-7,-51,7,-50,12,-28,-14,-26],coat)
 rect(-12,-34,24,4,'#312321');rect(5,-34,5,4,'#e8b760')
 if(!ava||state==='win'){
 g.save();g.translate(-19,-44);if(state==='win')g.scale(.67,.66)
 oval(-5,-3,22,30,'#231a18');oval(-6,-4,19,27,'#614027');oval(-6,-10,18,15,'#91673f')
 for(let j of [-16,6]){rect(j,-25,4,43,'#39291d');rect(j,-3,4,5,'#ecb95b')}
 line(-23,-28,7,-28,'#231f1d',14);line(-23,-29,7,-29,'#a48154',9);oval(-23,-29,5,5,'#664527');oval(-23,-29,2,2,'#302922');g.restore()
 }
 let arm=ava&&state==='meet'?24:5-step*11
 line(-2,-47,arm,-32,shade,10);line(-2,-47,arm,-33,ava?'#69a89a':'#b28454',6);oval(arm,-31,4,4,'#edaf75')
 oval(5,-60,15,16,shade);oval(7,-59,12,13,'#efb681');oval(16,-60,2,2.6,shade)
 poly([-10,-54,-14,-68,-8,-67,-12,-74,-4,-73,1,-80,6,-76,18,-76,23,-69,15,-70,20,-65,10,-66,3,-57,0,-62,-4,-53],hair)
 line(-8,-71,2,-75,ava?'#87cfbe':'#ffae54',2);line(-5,-52,11,-50,ava?'#ebd694':'#3a3027',6)
 g.restore()
}
function draw(){
 let target=x-Math.min(310,w/z*.28);cam=Math.max(0,target)
 rect(0,0,w,h,'#0d2134')
 if(bg.naturalWidth){let scale=Math.max(w*1.22/bg.width,h/bg.height),ww=scale*bg.width,hh=scale*bg.height;g.drawImage(bg,-(ww-w)*(.17+.72*x/goal),(h-hh)*.45,ww,hh)}
 let grad=g.createLinearGradient(0,0,0,h);for(let [k,c] of [[0,'#020911e6'],[.32,'#05132188'],[.6,'#06213818'],[.8,'#03121bd9'],[1,'#010913']])grad.addColorStop(k,c)
 rect(0,0,w,h,grad)
 if(!reduce)for(let i=0;i<52;i++){let u=((i*127.1+Math.sin(t+i)*15-cam*.06)%w+w)%w,v=h-((i*31+t*(5+i%11))%h);oval(u,v,1.1,1.4,i%2?'#ffcb82aa':'#98f5ff99')}
 g.save();g.translate(-cam*z,deck);g.scale(z,z)
 for(let [a,b] of spans){
 for(let k=a+64;k<b-45;k+=150){if(k<cam-170||k>cam+w/z+110)continue
 rect(k-18,12,36,h/z,'#191e26');rect(k-16,15,8,h/z,'#57473d')
 for(let j=20;j<500;j+=31)rect(k-18,j,36,3,'#101c24')
 for(let side of [-1,1]){g.beginPath();g.moveTo(k,128);g.quadraticCurveTo(k+side*19,20,k+side*89,19);g.lineWidth=15;g.strokeStyle='#1f2526';g.stroke()}
 rect(k-24,20,48,10,'#745538');rect(k-24,20,48,2,'#c69654')
 }}
 spans.forEach(([a,b],i)=>stone(a,b,i))
 for(let n of [35,2036]){
 let v=-97+5*Math.sin(t*2);glow(n,v,70,'#50fff68a')
 for(let s of [1,.57]){g.beginPath();g.moveTo(n,v-32*s);g.lineTo(n+14*s,v);g.lineTo(n,v+32*s);g.lineTo(n-14*s,v);g.closePath();g.strokeStyle='#a5fff8';g.lineWidth=2;g.stroke()}
 rect(n-22,-5,44,5,'#5cebdd')}
 person(state==='win'?x+79:2041,0,true)
 if(state==='win'){frog(x+35,-4);glow(x+30,-50,120,'#ffb95455')}
 else if(state==='start')frog(x+87,-3)
 else {for(let i=1;i<5;i++)frog(spans[i][0]+30,-4)}
 person(x,y)
 if(state==='fall'&&clock>.35)glow(spans[failure][1]+36,0,70,'#7dfffeaf')
 g.restore()
}
function animate(now){let dt=Math.min((now-last)/1000,.065);last=now;while(dt>0){let d=Math.min(dt,1/120);tick(d);dt-=d}draw();requestAnimationFrame(animate)}
requestAnimationFrame(animate)
