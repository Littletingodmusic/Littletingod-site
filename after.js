const after=document.createElement('section')
after.id='after';after.hidden=true;after.setAttribute('aria-label','After Hours listening gallery')
after.innerHTML=`<img class="plate" id="far" alt=""><div id="veil"><img class="plate" id="near" alt=""></div><div id="handle"></div><div id="light"></div>
<button id="split" role="slider" aria-valuemin="5" aria-valuemax="95" aria-label="Reveal the second scene">‹ ›</button>
<div class="lineup" id="topper"><button id="brand"><img src="eyes.svg" alt="">Tower</button><small id="tagline">Little Tin God　 /　 After hours</small><button id="quiet">Hide titles</button><button id="music">♫　Radio</button></div>
<div id="feet"><small id="volume"></small><h2></h2><p></p><div class="lineup"><button id="screening"></button><button id="prior" class="arrow" aria-label="Previous scene">←</button><div id="segments"></div><button id="forward" class="arrow" aria-label="Next scene">→</button></div></div>`
document.body.append(after)
let channel=1,dragging=false,cut=28
const pair=[[],['fluent','lyra','city','artist'],['save','ruins'],['empty','lantern','bonus9'],['sun','cat','bonus3'],['prayer','rain'],['ripples','machine','bonus6'],['tick','tick2'],['love','love2'],['paper','paper2']]
const fragments=['','What if the distance between two hands could hold a whole city?','How many falls before you let someone help?','Count to three. Even down here, there’s room for a waltz.','Emma has lost her cat. Tin has found an entire city.','Her face fills the skyline. He still takes the bus home alone.','He spent a lifetime building a way back to one moment.','Every gear in the city agrees on the beat. Then there’s Tick.','Each thinks the other is the one who needs rescuing.','The registry has approved your expression.']
function slide(v){cut=Math.min(95,Math.max(5,v));after.style.setProperty('--cut',cut+'%');$('#split').setAttribute('aria-valuenow',Math.round(cut))}
let variant=0
function paint(){
 let arr=pair[channel];$('#far').src=img(arr[variant%arr.length]);$('#near').src=img(arr[(variant+1)%arr.length]);after.style.setProperty('--pos',[50,53,40,42,50,52,32,28,52,50][channel]+'%')
 $('#volume').textContent='After hours　 /　 '+pad(channel)+' of 09'
 $('#feet h2').textContent=worlds[channel][0];$('#feet p').textContent=fragments[channel]
 $('#screening').textContent=channel<7?'▶　Watch video':'Studio notes'
 all('#segments button').forEach((b,i)=>b.classList.toggle('current',i===channel-1))
 if(!motion.matches)for(let node of [$('#near'),$('#far'),$('#feet h2')])node.animate([{opacity:.3},{opacity:1}],420)
}
function afterHours(n){let initial=after.hidden;channel=(n+8)%9+1;variant=0;after.hidden=false;player.hidden=true;slide(27);paint();if(initial){$('#split').focus();history.replaceState(null,'','#after-hours')}}
function leave(){after.hidden=true;history.replaceState(null,'',location.pathname);go(channel);$('#second').focus()}
$('#brand').onclick=()=>{leave();go(0)}
$('#quiet').onclick=e=>e.target.textContent=after.classList.toggle('clean')?'Show titles':'Hide titles'
$('#music').onclick=()=>{if(audio.paused){connect();play()}else audio.pause()}
function label(){$('#music').textContent=audio.paused?'♫　Radio':'Ⅱ　'+titles[song][0]}
audio.addEventListener('play',label);audio.addEventListener('pause',label)
audio.addEventListener('ended',()=>{if(!after.hidden){select(23-song);play()}})
$('#screening').onclick=()=>{if(channel<7)watch(channel-1);else{leave();note()}}
$('#prior').onclick=()=>afterHours(channel-1);$('#forward').onclick=()=>afterHours(channel+1)
for(let j=1;j<=9;j++){let b=document.createElement('button');b.title=worlds[j][0];b.ariaLabel=b.title;b.onclick=()=>afterHours(j);$('#segments').append(b)}
after.onpointerdown=e=>{if(e.target.closest('button')&&e.target.id!=='split')return;dragging=true;after.setPointerCapture(e.pointerId);slide(100*e.clientX/innerWidth)}
after.onpointermove=e=>{if(dragging)slide(100*e.clientX/innerWidth)}
after.onlostpointercapture=()=>{dragging=false;if(cut>92&&pair[channel].length>2){variant++;paint();slide(7)}}
after.onkeydown=e=>{if(e.key==='Escape')leave();if(e.key.startsWith('Arrow')){e.preventDefault();if(e.target===$('#split'))slide(cut+(e.key==='ArrowRight'?8:-8));else afterHours(channel+(e.key==='ArrowRight'?1:-1))}}
if(location.hash==='#after-hours')afterHours(1)
const portal=document.createElement('a')
portal.href='save-point/index.html'
portal.textContent='Play Save Point ↗'
portal.style.cssText='display:inline-flex;align-items:center;color:#92f5de;padding:10px 0;pointer-events:auto'
$('#feet').insertBefore(portal,$('#feet .lineup'))
