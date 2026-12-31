const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],img=artURL,mp3=k=>k+'-preview.mp3',pad=n=>String(n).padStart(2,'0')
const worlds=[['The Tower','tower'],...titles.slice(0,6),['Why Can’t I Line Up?','tick',0,0,'What if everyone kept the same beat except you?'],['Love Will Find You Someday','love',0,0,'Two people nobody looks for find each other.'],['Paper Face','paper',0,0,'How long can you keep wearing the face they prefer?'],...signals.slice(10).map(id=>{const s=stories.find(r=>r[0]===id);return [s[1],s[9][0][0],null,null,s[2],s[9][0][2]]})]
const count=worlds.length-1
const toBook=n=>storyAt(n)?'<a class="hot" href="'+bookURL(n)+'">Signal Book　/　'+storyAt(n)[9].length+' plates ↗</a>':''

const notes=[
['tower','A signal from the tower','Turn the dial or pick a destination on the map. Look for a pulsing diamond in each world to uncover a second scene. Orange rings mark your discoveries.'],
['city','The distance between two hands','There’s a whole drowned city in the gap between Abbot and Lyra. Take away the towers and the falls, and the feeling still fits in one word. Almost.'],
['ruins','Back at the beginning','The first fall is a joke. By the third, you know how much that pack weighs. Watch the distance between Jenkins and Ava each time he lands back here.'],
['lantern','Count in threes','Listen for the waltz. Follow the lantern for three beats at a time. Even the darkest passages give the two of them a dance floor.'],
['cat','A city at ankle height','The lights are spectacular from up high. Get down to Tin’s level and the entire sky is in a puddle.'],
['rain','The empty seat','A woman can fill a billboard and still be absent from a bus shelter. The bigger her image gets, the lonelier the walk home feels.'],
['machine','What the water keeps','Look at the brass wings, then at the hands that built them. A lifetime of work for the sake of one moment. Which moment would you go back for?'],
['tick2','A city with a pulse','Tick lives inside the rib cage of an ancient fallen giant. Imagine crossing a street where every wheel and foot obeys the same clock. Now give him a syncopated guitar.'],
['love2','The long way up','A barbarian and a tiny goblin have to get out of here together. In a duet, either voice can carry the other. The same rule applies to the climb.'],
['paper2','A smile by the metre','At the Civic Registry, a printing press turns out identical expressions. Somewhere in that machinery is a man with a very loud objection. The octave riff starts the rollers.'],
 ['t10508','One drop below the window','Before you meet Mara, look at the rings in the puddle. In the Signal Book you can clear the glass yourself.'],
 [54,'The quarry in the clouds','Look for a way to get to work. Now follow the chains down. The ground is going to work too.'],
 [95,'The sound of a small step','Callis and Crumb can cross this room in a few strides. Listen to how carefully the guitar picks its way across it.']]
const key='ltg-tower-v3',motion=matchMedia('(prefers-reduced-motion:reduce)'),player=$('#player'),panel=$('#panel'),audio=$('audio'),modal=$('dialog')
let at=0,found=new Set(),last=0,view='',song=12,resume=false
try{let s=JSON.parse(localStorage.getItem(key));if(s){found=new Set(s.found);last=s.last||0}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({found:[...found],last}))}catch{}}
function pick(){for(let j=0;j<count;j++){let i=(last+j)%count+1;if(!found.has(i))return i}return Math.floor(Date.now()/86400000)%count+1}
const yt=i=>'https://youtu.be/'+titles[i][2],listen=i=>'https://distrokid.com/hyperfollow/littletingod/'+titles[i][4]
const link=(url,text)=>'<a target="_blank" rel="noopener" href="'+url+'">'+text+' ↗</a>'
function hide(){panel.hidden=true;$('#stage').hidden=false;document.body.classList.remove('open');all('nav button').forEach(e=>e.classList.remove('active'));view=''}
function go(n,animate=true,write=true){
 if(write)history.replaceState(null,'',stationURL((n+worlds.length)%worlds.length))
 hide();at=(n+worlds.length)%worlds.length
 if(at){last=at;save()}
 const [t,k,,,desc,alt]=worlds[at]
 document.body.classList.toggle('tuned',!!at);$('#rail').dataset.station=at
 $('#scene').src=img(k);$('#scene').alt=alt||t
 const chapter=storyAt(at)
 $('#cue').textContent=at?'Signal '+pad(at)+'　 /　 '+(at<7?'Music video　'+worlds[at][3]:chapter?'Signal Book':'Studio preview'):'Transmission Tower　 /　 '+count+' worlds'
 $('h1').innerHTML=at?t:'Little <br>Tin God'
 $('#lead').textContent=at?desc:'The music is the soul. Everything else listens.'
 $('#enter').textContent=at?(at<7?'▶　Watch video':chapter?'Open chapter　↗':'Explore artwork　＋'):'Find a world　→'
 $('#second').textContent=at?(at<7?'Signal Book　↗':chapter?'Behind the song':'All worlds'):'The Signal Book　↗'
 $('#paths').innerHTML=(chapter?'<button data-song="'+chapter[0]+'">▶ Listen　24s</button>':'')+'<button id="night">After hours　✦</button>'+(at===2?'<a href="save-point/index.html">Play Save Point</a>':'')+(at===0?'<a style="color:#ffc28d" href="night/">Night Shift &#8599;</a><a href="music/">Videos</a><a href="underneath/">The Underneath</a>':'')
 $('#night').onclick=()=>afterHours(at||1)
 $('#beacon').title=notes[at][1]
 $('#beacon').ariaLabel=at?'Discover '+notes[at][1]:'Find a signal'
 $('#station').textContent=pad(at)+'　/　'+t
 all('#rail button').forEach((b,i)=>{b.classList.toggle('active',i===at);b.setAttribute('aria-pressed',i===at)})
 if(animate&&!motion.matches){$('#scene').animate([{clipPath:'circle(0% at 65% 36%)',opacity:.15},{clipPath:'circle(125% at 65% 36%)',opacity:1}],{duration:675,easing:'ease-out'});$('#copy').animate([{opacity:0},{opacity:1}],400)}
}
$('#rail').innerHTML=worlds.map(([t],i)=>'<button title="'+t+'" aria-label="Tune to '+t+'" data-go="'+i+'">'+pad(i)+'</button>').join('')
let drag=false
function tune(e){const r=$('#rail').getBoundingClientRect(),n=Math.max(0,Math.min(count,Math.floor(worlds.length*(e.clientX-r.left)/r.width)));if(n!==at)go(n,false)}
$('#rail').onpointerdown=e=>{if(e.button)return;drag=true;e.currentTarget.setPointerCapture(e.pointerId);tune(e)}
$('#rail').onpointermove=e=>{if(drag)tune(e)}
$('#rail').onlostpointercapture=()=>drag=false
$('#rail').onpointerup=()=>drag=false
$('#home').onclick=()=>go(0);$('#next').onclick=()=>go(at+1);$('#prev').onclick=()=>go(at-1)
$('#station').onclick=()=>openView('map')
$('#enter').onclick=()=>!at?openView('map'):at<7?watch(at-1):storyAt(at)?location.assign(bookURL(at)):note()
$('#second').onclick=()=>!at||at<7?location.assign(bookURL(at)):storyAt(at)?note():openView('map')
$('#beacon').onclick=()=>note()
function display(k,tag,html){
 view=k;panel.hidden=false;$('#stage').hidden=true;player.hidden=true;document.body.classList.add('open')
 all('nav button').forEach(e=>e.classList.toggle('active',e.dataset.view===k))
 $('#tag').textContent=tag;$('#inside').innerHTML=html;if(k==='map'||k==='note')rewards();panel.scrollTop=0;$('#panel .close').focus({preventScroll:true})
}
function note(){
 if(at){found.add(at);save()}
 const [k,t,p]=notes[at],n=pick()
 display('note',at?worlds[at][0]+'　 /　 '+found.size+' of '+count+' discovered':'Transmission received','<div class="split"><img src="'+img(k)+'" alt="'+t+'"><div><h2>'+t+'</h2><p>'+p+'</p>'+toBook(at)+(at&&at<7?'<button class="hot" data-watch="'+(at-1)+'">▶　Watch music video</button>':'')+'<button class="hot" data-go="'+n+'">'+(found.size===count?'Today’s signal':'Tune in')+'　 /　'+worlds[n][0]+' →</button></div></div>')
}
function openView(k){
 if(view===k){dismiss();return}
 if(k!=='map'&&view==='map')history.replaceState(null,'',stationURL(at))
 if(k==='map'){
 history.replaceState(null,'','#worlds')
 const coords=[[50,10],[72,14],[88,29],[91,50],[88,71],[72,86],[50,90],[28,86],[12,71],[9,50],[12,29],[28,14]]
 const beams=coords.map(([x,y])=>'<line x1="50" y1="50" x2="'+x+'" y2="'+y+'"/>').join('')
 const nodes=coords.map(([x,y],j)=>'<button class="orb '+(found.has(j+1)?'found':'')+'" style="left:'+x+'%;top:'+y+'%" data-go="'+(j+1)+'"><img alt="" src="'+img(worlds[j+1][1])+'"><span><small>'+pad(j+1)+'</small> '+worlds[j+1][0]+'</span></button>').join('')
 display(k,'Signal map　 /　 '+found.size+' of '+count+' discovered','<div class="mapTitle"><h2>Find a world</h2><button class="random" data-go="'+pick()+'">'+(found.size===count?'Today’s signal':'Find an unseen scene')+' ↗</button></div><p class="mapHelp">Tune to a world. Open its glowing diamond to discover a second scene.</p><div id="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#7ac9f85c" stroke-width=".13" stroke-dasharray=".6 .6"><ellipse cx="50" cy="50" rx="41" ry="39"/><ellipse cx="50" cy="50" rx="25" ry="24"/>'+beams+'</g></svg><a class="hub" href="book.html"><img src="eyes.svg" alt="">Signal Book</a>'+nodes+'</div>'+(last?'<button class="random" data-go="'+last+'">Return to '+worlds[last][0]+' →</button>':''))
 }else if(k==='films')display(k,'Watch　 /　 '+titles.length+' transmissions','<h2>Music videos</h2>'+titles.map(([t,k,id,d],i)=>'<button class="row" data-watch="'+i+'"><img alt="" src="'+img(k)+'"><strong>'+t+'</strong><span>▶ '+d+'</span></button>').join(''))
 else if(k==='songs')display(k,'Listen　 /　 Little Tin God','<h2>On the radio</h2><p>Choose a signal to hear it while you explore the Tower.</p><div class="links"><button class="hot" data-song="12">▶　Knocking Down Your Walls</button><button class="hot" data-song="11">▶　Jericho</button></div><div class="links">'+storyButtons()+'</div><div class="links">'+link('https://music.apple.com/us/artist/little-tin-god/1893544903','Apple Music')+link('https://open.spotify.com/album/6dL3yxqqF4xTEGEIAPI5Sv','Save Point on Spotify')+'</div>'+titles.map(([t,k,,,s],i)=>i>=6&&s?'<a class="row" target="_blank" rel="noopener" href="'+listen(i)+'"><img alt="" src="'+img(k)+'"><strong>'+t+'</strong><span>Listen ↗</span></a>':'').join(''))
 else display(k,'About　 /　 The artist','<div class="split"><img src="'+img('artist')+'" alt="Abbot rowing at sunset"><div><h2>Little Tin God</h2><p>A guitar part recorded on a phone. A few bars in GarageBand. Sometimes a whole song that’s been waiting years for an ending.</p><p>That’s where most of my songs start. Then a feeling gets a world of its own. The person you can almost reach is standing across a ravine. The weight you carry up the hill comes back every time you fall.</p><p><em>The song begins with something personal. The art transforms it. The audience makes it personal again.</em></p><div class="links">'+link('https://www.youtube.com/@Little_Tin_God','YouTube')+link('https://www.instagram.com/little_tin_god','Instagram')+link('https://www.tiktok.com/@little_tin_god','TikTok')+'<a href="mailto:hello@littletingod.live">Contact ↗</a></div><p>In the <a href="book.html"><em>Signal Book</em></a>, you can hear the songs alongside character studies, storyboards and scenes from the videos. I use Suno to develop music and Neural Frames and CapCut to bring the drawings to life.</p><p>Make something worth standing behind.<br>The music is the soul. Everything else listens.</p></div></div>')
}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.view)openView(d.view);if(d.go!==undefined)go(+d.go);if(d.watch!==undefined)watch(+d.watch);if(d.song){dismiss();select(isNaN(+d.song)?d.song:+d.song);hide();player.hidden=false;play()}})
function dismiss(){hide();history.replaceState(null,'',stationURL(at))}
$('#panel .close').onclick=dismiss
function watch(i){
 if(location.protocol==='file:'){audio.pause();window.open(yt(i),'_blank','noopener');return}
 resume=!audio.paused;audio.pause();player.hidden=true
 $('#direct').href=yt(i);$('#cap').textContent=titles[i][0]
 let f=document.createElement('iframe');f.title=titles[i][0];f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.referrerPolicy='strict-origin-when-cross-origin';f.src='https://www.youtube-nocookie.com/embed/'+titles[i][2]+'?autoplay=1&rel=0';$('#screen').replaceChildren(f);modal.showModal()
}
$('dialog .close').onclick=()=>modal.close()
modal.onclose=()=>{$('#screen').replaceChildren();if(resume)play()}
const playlist=[12,11,...signals.filter((id,i)=>storyAt(i))]
function storyButtons(){return playlist.slice(2).map(id=>'<button class="preview" data-song="'+id+'">▶　'+storyAt(signals.indexOf(id))[1]+'</button>').join('')}
function select(i){
 song=i
 const s=typeof i==='string'?storyAt(signals.indexOf(i)):null
 $('#track').textContent=s?s[1]:titles[i][0]
 $('#duration').textContent='Tower radio　/　'+(s?'24':'30')+'s preview'
 $('#stream').href=s?bookURL(signals.indexOf(i)):listen(i)
 $('#stream').target=s?'_self':'_blank'
 $('#stream').textContent=s?'Read this signal ↗':'Hear the full song ↗'
 audio.src=s?'book/'+i+'.mp3':mp3(titles[i][1])
 $('#seek').value=0;$('#elapsed').textContent='0:00'
}
function skip(){select(playlist[(playlist.indexOf(song)+1)%playlist.length]);play()}
function play(){audio.play().catch(()=>{$('#elapsed').textContent='Retry'})}
$('#sound').onclick=()=>player.hidden=!player.hidden
$('#shut').onclick=()=>player.hidden=true
$('#start').onclick=()=>audio.paused?play():audio.pause()
$('#skip').onclick=skip
audio.onplay=audio.onpause=()=>{document.body.classList.toggle('playing',!audio.paused);$('#start').textContent=audio.paused?'▶':'Ⅱ';$('#start').ariaLabel=audio.paused?'Play preview':'Pause preview'}
audio.ontimeupdate=()=>{$('#seek').value=audio.currentTime/(audio.duration||30)*100;$('#elapsed').textContent='0:'+pad(Math.floor(audio.currentTime))}
$('#seek').oninput=e=>{if(audio.duration)audio.currentTime=audio.duration*e.target.value/100}
document.onkeydown=e=>{if(!document.querySelector("#after").hidden||modal.open)return;if(e.key==='Escape'){if(!player.hidden)player.hidden=true;else dismiss()}if(!view&&e.target.tagName!=='INPUT'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(at+(e.key==='ArrowRight'?1:-1))}}
let finger
$('#stage').ontouchstart=e=>{finger=e.target.closest('button,#rail')?null:e.touches[0]}
$('#stage').ontouchend=e=>{let f=e.changedTouches[0];if(finger&&Math.abs(f.clientX-finger.clientX)>60&&Math.abs(f.clientY-finger.clientY)<65)go(at+(f.clientX<finger.clientX?1:-1))}
const c=$('#dust'),ctx=c.getContext('2d'),stars=Array.from({length:125},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6])
let x=.5,y=.5;document.onpointermove=e=>{x=e.clientX/innerWidth;y=e.clientY/innerHeight}
function draw(t){if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
ctx.clearRect(0,0,c.width,c.height)
for(let [u,v,z,p] of stars){let a=u*c.width+Math.sin(t*.0003+p)*15+(x-.5)*z*36,b=((v-t*.000015*z)%1+1)%1*c.height+(y-.5)*z*20;ctx.fillStyle=z>.55?'#ffc180':'#7fdcff';ctx.globalAlpha=.36+.33*Math.sin(p+t*.001);ctx.beginPath();ctx.arc(a,b,.5+z*z*1.25,0,7);ctx.fill()}
spectrum();if(!motion.matches)requestAnimationFrame(draw)}

const extra={3:['Sunshine Chaos','A rooftop seat for the end of the world.',3],6:['Ripples','What survives at the bottom of the sea?',5],9:['Empty as the Night','One last dance before the light goes.',2]}
function rewards(){
 const box=document.createElement('div'),f=found.size
 box.innerHTML=[3,6,9].map(n=>f>=n?'<button class="bonus" data-bonus="'+n+'">✦　'+extra[n][0]+'　/　Bonus still</button>':'').join('')+(f===count?'<a class="bonus" href="book.html">✦　All signals found　/　Enter the Signal Book ↗</a>':f<9?'<p class="micro">'+(3-f%3)+' more '+(f%3===2?'discovery':'discoveries')+' to reveal a bonus still</p>':'')
 if(view==='note'&&f&&f%3===0&&f<10)$('#inside').prepend(box);else $('#inside').append(box)
}
document.addEventListener('click',e=>{
 let n=e.target.dataset.bonus;if(!n)return
 let [t,line,i]=extra[n]
 display('bonus','After hours　 /　 '+t,'<img id="vaultArt" src="'+img('bonus'+n)+'" alt="'+t+' bonus scene"><p id="insight">'+line+'</p><div class="links"><button data-watch="'+i+'">▶　Watch '+t+'</button><button data-view="map">World map →</button></div>')
})
let ac,an,bins
function connect(){
 if(!window.AudioContext||motion.matches||location.protocol==='file:'&&!audio.src.startsWith('data:'))return
 if(!ac){ac=new AudioContext();an=ac.createAnalyser();an.fftSize=512;bins=new Uint8Array(an.frequencyBinCount);ac.createMediaElementSource(audio).connect(an);an.connect(ac.destination)}
 ac.resume().catch(()=>{})
}
document.addEventListener('click',e=>{if(e.target.closest('#start,#skip,[data-song]'))connect()},true)
function spectrum(){
 if(!an||audio.paused||view)return
 an.getByteFrequencyData(bins)
 const r=$('#rail').getBoundingClientRect()
 if(r.width){
 const w=r.width/120
 for(let i=0;i<120;i++){
 const s=bins[Math.floor(1+Math.pow(i/120,2)*180)]/255
 ctx.fillStyle=i<60?'#ff9845':'#7de2ff';ctx.globalAlpha=.25+s*.5
 ctx.fillRect(r.left+i*w,r.top+r.height/2-s*25,w*.35,s*32)
 }}
 const p=$('#beacon').getBoundingClientRect()
 ctx.beginPath();ctx.arc(p.left+p.width/2,p.top+p.height/2,30+bins[3]*.12,0,7);ctx.strokeStyle='#ffc391';ctx.globalAlpha=.55;ctx.stroke()
}
function routeTower(){
 oldChapter()
 const n=signals.indexOf(location.hash.slice(8))
 go(location.hash.startsWith('#signal-')&&n>0?n:0,false,false)
 if(location.hash==='#worlds')openView('map')
}
draw(0);select(12);routeTower()
window.addEventListener('hashchange',()=>{after.hidden=true;routeTower();if(location.hash==='#after-hours')afterHours(1)})
