'use strict'
const $=s=>document.querySelector(s),on=(id,f)=>$(id).onclick=f, audio=$('audio'),dialog=$('#drawer'),viewer=$('#viewer'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const pad=n=>('0'+n).slice(-2),pic=n=>(typeof n==='number'||/^[tsf][0-9-]+$/.test(n))?'book/'+n+'.webp':n.startsWith('@')?'save-point/'+n.slice(1)+'.webp':'media/'+n+'.webp'
const pages=[['cover','The Signal Book','','','','','','',-1,[[266,'Beside the fire','Find the two figures in the foreground. The city is a long way from here.'],[261,'Follow the light','The first chapter begins with a chase.']]],...stories]
let current=0,plate=0,listen=false,turning=false,seen=[],last=0
try{let data=JSON.parse(localStorage.ltgBook1);seen=data.seen;last=data.last}catch{}
function remember(){try{localStorage.ltgBook1=JSON.stringify({seen,last})}catch{}}
function go(i,sound=listen,historyMode='pushState'){
 if(i<0)i=10;if(i>10)i=0
 if(dialog.open)dialog.close();if(viewer.open)viewer.close()
 current=i;const [id,title,lead,,,,,,film,images]=pages[i]
 const frequency=signals.indexOf(id)
 $('.tower').href=stationURL(frequency)
 $('.tower').textContent=i?'Tower '+pad(frequency):'Tower'
 if(historyMode&&location.hash!=='#'+id)history[historyMode](null,'','#'+id)
 if(i){last=i;if(!seen.includes(i))seen.push(i);remember()}
 document.title=i?title+' — Little Tin God':'Little Tin God — The Signal Book'
 document.body.classList.toggle('cover',!i);window.scrollTo(0,0)
 $('#scene').src=pic(images[0][0]);$('#scene').alt=images[0][2];document.body.style.setProperty('--pos',[74,55,39,32,55,65,40,44,50,34,60][i]+'%')
 if(!reduce){$('#scene').animate([{clipPath:'inset(0 0 0 70%)',opacity:.45},{clipPath:'inset(0 0 0 0)',opacity:1}],{duration:570,easing:'cubic-bezier(.25,.8,.25,1)'});$('#copy').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],480)}
 $('#eyebrow').textContent=i?'Signal '+pad(frequency)+'　/　Chapter '+pad(i):'Little Tin God　 /　 Tower archive'
 $('h1').textContent=title;$('#lead').textContent=lead||'Ten songs from the Tower. Hear the music and turn through the drawings behind each world.'
 $('#notes').textContent=i?'Underneath　↗':'Choose a chapter　→'
 $('#more').innerHTML=i===2?'<a href="save-point/index.html">Play Save Point　↗</a>':i===0?'<a href="./#after-hours">After hours　↗</a><a href="./">Return to Tower　↗</a>':film>=0?'<a target="_blank" rel="noopener" href="https://youtu.be/'+titles[film][2]+'">Watch full video　↗</a>':'<button id="inspect">Open sketchbook　＋</button>'
 if([1,2,6,7,8,9].includes(i)){
 const btn=document.createElement('button');btn.textContent='Sketchbook ＋';btn.onclick=()=>notes(true);$('#more').prepend(btn)
 }
 if(i){
 let share=document.createElement('button');share.textContent='Share chapter ↗';share.onclick=async()=>{
 const url='https://littletingod.live/book.html#'+id
 try{if(navigator.share){await navigator.share({title:title+' — Little Tin God',url});return}
 await navigator.clipboard.writeText(url);share.textContent='Link copied ✓';setTimeout(()=>share.textContent='Share chapter ↗',2400)}
 catch(e){if(e.name!=='AbortError')prompt('Copy this chapter link',url)}
 };$('#more').append(share)
 }
 if($('#inspect'))on('#inspect',()=>notes(true))
 $('#art span').textContent=i?'Art　 /　 '+pad(images.length):'Look closer'
 $('#return').textContent=!i&&last?'Resume　 /　'+pages[last][1]+' →':i===10?'Return to Tower　↗':'Next　 /　'+pages[i+1][1]+'　→'
 $('#status').textContent=i?'CH '+pad(i)+'　 /　10':'Vol. 01　 /　 10 songs'
 $('#ticks').innerHTML=pages.map(([k,name],j)=>'<button aria-label="'+(j?name:'Cover')+'" title="'+name+'" class="'+(j===i?'here':seen.includes(j)?'read':'')+'" data-i="'+j+'"></button>').join('')
 audio.pause();listen=Boolean(sound&&i);$('#deck').hidden=!i;$('#track').textContent='Signal '+pad(frequency)+'　/　24s';$('#seek').value=0;$('time').textContent='0:00'
 if(i){audio.src='book/'+id+'.mp3';audio.load();if(listen)start()}else audio.removeAttribute('src')
 buttons()
}
function buttons(){let p=!audio.paused;$('#toggle').textContent=p?'Ⅱ':'▶';$('#play').textContent=current===0?'▶　Listen from the start':p?'Ⅱ　Pause excerpt':'▶　Listen　24s';$('#mute').textContent=listen?'Auto next　On':'Auto next　Off'}
function start(){audio.volume=.9;audio.play().catch(e=>{if(e.name!=='AbortError'){listen=false;buttons();$('#track').textContent='Tap play to retry'}})}
function toggle(){if(!current)return go(1,true);if(audio.paused)start();else{audio.pause();listen=false}}
audio.onpause=audio.onplay=buttons
audio.onended=()=>{if(listen&&current<10&&!dialog.open&&!viewer.open)go(current+1,true);else{listen=false;buttons()}}
audio.ontimeupdate=()=>{let t=audio.currentTime;$('#seek').value=1000*t/(audio.duration||24);$('time').textContent='0:'+pad(Math.floor(t));audio.volume=Math.max(0,.88*Math.min(1,Math.max(.03,t*3),((audio.duration||24)-t)/1.7))}
$('#seek').oninput=e=>{if(audio.duration)audio.currentTime=e.target.value*audio.duration/1000}
on('#toggle',toggle);on('#play',toggle);on('#mute',()=>{listen=!listen;if(listen&&audio.paused)start();buttons()})
on('#prev',()=>go(current-1));on('#next',()=>go(current+1));on('#return',()=>current===10?location.assign('./'):go(!current&&last?last:current+1));on('#logo',()=>audio.pause())
document.addEventListener('click',e=>{let el=e.target.closest('[data-i]');if(el)go(+el.dataset.i);let p=e.target.closest('[data-p]');if(p)show(+p.dataset.p)})
function drawer(label,html){$('#label').textContent=label;$('#content').innerHTML=html;dialog.showModal();dialog.scrollTop=0}
on('#close',()=>dialog.close());on('#index',()=>drawer('Contents　 /　 '+seen.length+' of 10 visited','<h2>The Signal Book</h2><p>Choose a chapter. The number beside each song is its signal on the Tower dial.</p>'+stories.map((s,i)=>'<button class=entry data-i="'+(i+1)+'"><small>'+pad(signals.indexOf(s[0]))+'</small><img alt="" src="'+pic(s[9][0][0])+'">'+s[1]+'<b>'+(seen.includes(i+1)?'✦':'→')+'</b></button>').join('')+'<div class=links><a href="./#after-hours">After hours ↗</a><a href="save-point/index.html">Play Save Point ↗</a><a href="./">Tower ↗</a></div>'))
on('#about',()=>drawer('Studio　 /　 Little Tin God','<h2>Before the picture</h2><p class=listen>The song begins with something personal. The art transforms it. The audience makes it personal again.</p><p>Most of these songs started as something I played. A guitar part on a phone. A rhythm in GarageBand. Sometimes a whole recording that sat for years before I knew what to do with it.</p><p>I use Suno to develop music, build character and world studies with generative tools, and work with Neural Frames and CapCut to make the videos. The part I keep coming back to is the moment a beautiful shot feels wrong against a song.</p><h3>One example</h3><p>On Tiptoe, the faces worked. Then the vocal let loose and the picture barely moved. We went back to the drawings. You can see the distance between the two characters open up and close again.</p><button class=hot data-i=5>Hear Tiptoe　→</button><h3>Find Little Tin God</h3><div class=links><a href="https://www.youtube.com/@Little_Tin_God" target=_blank rel=noopener>YouTube ↗</a><a href="https://www.instagram.com/little_tin_god" target=_blank rel=noopener>Instagram ↗</a><a href="https://www.tiktok.com/@little_tin_god" target=_blank rel=noopener>TikTok ↗</a></div><p>Make something worth standing behind.<br>The music is the soul. Everything else listens.</p>'))
function notes(jump=false){
 if(!current)return go(1,false)
 let [id,title,,listenFor,first,body,second,end,film,images]=pages[current],n=[0,3,3,2,3,3,1,1,1,1,0][current]
 drawer('Underneath　 /　 '+pad(current),'<h2>'+title+'</h2><p class=listen>'+listenFor+'</p><button class=hot id=replay>▶　Replay the excerpt</button><h3>'+first+'</h3><p>'+body+'</p><button class=picture data-p="'+n+'"><img alt="'+images[n][1]+'" src="'+pic(images[n][0])+'">'+images[n][1]+'　 /　Inspect ＋</button><h3>'+second+'</h3><p>'+end+'</p><div class=links><button class=hot data-p=0>All '+images.length+' plates　→</button>'+(current===2?'<a href="save-point/index.html">Play the crossing ↗</a>':'')+(film>=0?'<a href="https://youtu.be/'+titles[film][2]+'" target=_blank rel=noopener>Music video ↗</a>':'')+'</div>')
 if(current!==3){
 const groups={1:[['Abbot and Lyra',1],['The pursuit',6],['Underneath',8],['Cover study',11]],4:[['The quarry',0],['Wings and crew',3]],5:[['Callis and Crumb',0],['Inside the chamber',4],['Cover study',7]],2:[['The original studies',2],['Seven expressions',6],['The weight of the pack',13],['Ava and the Shrine Frog',18],['Across the chasm',21],['Cover study',23]],6:[['The characters',3],['Lore and locations',5],['Video frames',7],['Cover studies',12],['The lantern and the vault',14],['Portraits in stained glass',17],['The waltz',20]],7:[['Emma and Tin',3],['Prism, disc and board',7],['Storyboards',10],['Video frames',13],['Two skies',16],['Reading the faces',18],['Motion studies',23]],8:[['Cover studies',2],['The billboard',4],['City at night',6],['Faces and glass',9],['The space between',12],['Wardrobe studies',15],['Paired portraits',17]],9:[['Cover studies',3],['Brass and water',5],['The lost street',8],['The keeper',10]],10:[['Mara’s sketchbook',1],['Under cover',5],['At the window',8],['Through the lens',12],['The light returns',14]]}
 const book=document.createElement('div')
 book.innerHTML='<h3>Inside the sketchbook</h3>'+groups[current].map(([name,n])=>'<button class="entry" data-p="'+n+'"><small>'+pad(n+1)+'</small><img loading="lazy" alt="" src="'+pic(images[n][0])+'">'+name+'<b>↗</b></button>').join('')

 if(current===2){
 const strip=document.createElement('section')
 strip.innerHTML='<h3>How long is a second chance?</h3><p>Drag through seven drawings of Jenkins. Stop on the face you’d cut to just after a fall.</p><button class="picture" data-p="6" style="display:block;width:min(100%,31vh);margin:auto;padding:0"><img style="width:100%;height:auto;aspect-ratio:2/3;display:block" alt=""></button><input type="range" aria-label="Jenkins expression" min="1" max="7" value="1" style="display:block;width:100%;margin:8px 0;height:36px;accent-color:#7fe5e8;cursor:ew-resize"><div style="display:flex;align-items:center;justify-content:space-between"><button aria-label="Previous expression">←</button><strong aria-live="polite"></strong><button aria-label="Next expression">→</button></div>'
 const range=strip.querySelector('input'),[frame,prev,next]=strip.querySelectorAll('button')
 const frames=images.slice(6,13).map(([src,name])=>{const im=new Image();im.src=pic(src);im.alt=name;return im})
 function pose(v){
 const i=(v+6)%7
 range.value=i+1
 range.setAttribute('aria-valuetext',images[i+6][1])
 frame.dataset.p=i+6
 frame.firstChild.src=frames[i].src
 frame.firstChild.alt='Enlarge • '+frames[i].alt
 strip.querySelector('strong').textContent=pad(i+1)+' / '+frames[i].alt
 }
 range.oninput=()=>pose(+range.value)
 prev.onclick=()=>pose(+range.value-1)
 next.onclick=()=>pose(+range.value+1)
 pose(1)
 book.prepend(strip)
 }

 if(current===6)study(book,images,{title:'A waltz in three drawings',intro:'Follow the weight from their feet to their hands. Choose a pose or play the three drawings over the excerpt.',cuts:[
 {name:'I · Plant',plates:[21],text:'Two figures stand under the arch. Their shadows meet at the floor.'},
 {name:'II · Turn',plates:[22],text:'The room tips sideways. Watch the line between their shoulders.'},
 {name:'III · Hold',plates:[24],text:'Everything comes to rest at her fingertips.'}]})
 if(current===8)study(book,images,{title:'Put them in the same frame',intro:'Two separate sets of portraits. Bring the camera closer, one cut at a time. Tap either drawing to open it.',cuts:[
 {name:'Street',plates:[17,18],text:'They could pass each other on this street.'},
 {name:'Profile',plates:[19,20],text:'Cut at the shoulder. Now they seem to be listening.'},
 {name:'Close',plates:[21,22],text:'Take away the skyline. Who looks lonelier now?'}]})
 if(current===10)pane(book,images)
 if(current===7){
 const box=document.createElement('div')
 box.innerHTML='<h3>Two skies over the same song</h3><p>Slide between the two drawings. Keep your eye on Emma and Tin. What makes them get to their feet?</p><div style="position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:4px"><img alt="A city inside a giant squid" src="book/s8002.webp" style="width:100%;height:100%;object-fit:cover;display:block"><img id="amber" alt="A luminous squid over a waterfall" src="book/s8020.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 0 0 50%)"><div id="seam" style="position:absolute;inset:0 auto 0 50%;background:#fff8dc;width:2px;display:grid;place-content:center"><b style="color:#fff;background:#061522d9;border:1px solid #fff9;padding:7px;border-radius:50%;white-space:nowrap">‹　›</b></div><input aria-label="Compare the two skies" id="compare" type="range" min="0" max="100" value="50" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:ew-resize;touch-action:pan-y"></div><div style="display:flex;justify-content:space-between"><button data-p="16">City inside • enlarge</button><button data-p="17">Waterfall • enlarge</button></div>'
 book.prepend(box)
 let knob=box.querySelector('#compare')
 function reveal(v){$('#amber').style.clipPath='inset(0 0 0 '+v+'%)';$('#seam').style.left=v+'%';knob.value=v}
 knob.oninput=()=>reveal(knob.value)
 function move(e){let r=knob.getBoundingClientRect();reveal(Math.max(0,Math.min(100,100*(e.clientX-r.left)/r.width)))}
 knob.onpointerdown=e=>{e.preventDefault();knob.setPointerCapture(e.pointerId);move(e)}
 knob.onpointermove=e=>{if(knob.hasPointerCapture(e.pointerId))move(e)}

 }
 $('#content').append(book)
 if(jump===true)dialog.scrollTop=book.offsetTop-95
 }
 if(current===3){
 const box=document.createElement('div')
 box.innerHTML='<h3>When the city hears him</h3><p>Drag across the engine room. On the left, the city keeps time. On the right, the warmth of Tick’s workshop has reached the machinery.</p><div style="position:relative;aspect-ratio:16/9;overflow:hidden;border-radius:4px"><img alt="The teal chamber" src="book/t405.webp" style="width:100%;display:block"><img id="amber" alt="The orange chamber" src="book/t385.webp" style="position:absolute;inset:0;width:100%;clip-path:inset(0 0 0 50%)"><div id="seam" style="position:absolute;inset:0 auto 0 50%;background:#fff8dc;width:2px;display:grid;place-content:center"><b style="color:#fff;background:#061522d9;border:1px solid #fff9;padding:7px;border-radius:50%;white-space:nowrap">‹　›</b></div><input aria-label="Compare the two engine rooms" id="compare" type="range" min="0" max="100" value="50" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:ew-resize;touch-action:pan-y"></div><div style="display:flex;justify-content:space-between"><button data-p="13">City • enlarge</button><button data-p="14">Tick • enlarge</button></div>'
 $('#content .links').before(box)
 let knob=$('#compare')
 function reveal(v){$('#amber').style.clipPath='inset(0 0 0 '+v+'%)';$('#seam').style.left=v+'%';knob.value=v}
 knob.oninput=()=>reveal(knob.value)
 function move(e){let r=knob.getBoundingClientRect();reveal(Math.max(0,Math.min(100,100*(e.clientX-r.left)/r.width)))}
 knob.onpointerdown=e=>{e.preventDefault();knob.setPointerCapture(e.pointerId);move(e)}
 knob.onpointermove=e=>{if(knob.hasPointerCapture(e.pointerId))move(e)}
 const book=document.createElement('div')
 book.innerHTML='<h3>Inside the sketchbook</h3>'+[['The capital',0],['Tick and the Princess',4],['The workshop',7],['Walkers and Titans',9],['The engine room',13],['Storyboards',15],['Cover studies',19]].map(([name,num])=>'<button class="entry" data-p="'+num+'"><small>'+pad(num+1)+'</small><img loading="lazy" alt="" src="'+pic(images[num][0])+'">'+name+'<b>↗</b></button>').join('')
 $('#content').append(book)
 if(jump===true)dialog.scrollTop=book.offsetTop-95
 }
 on('#replay',()=>{if(!audio.paused){audio.pause();listen=false;$('#replay').textContent='▶　Replay the excerpt'}else{audio.currentTime=0;start();$('#replay').textContent='Ⅱ　Pause'}})
 $('#replay').textContent=audio.paused?'▶　Replay the excerpt':'Ⅱ　Pause'
}
audio.addEventListener('ended',()=>{if($('#replay'))$('#replay').textContent='▶　Replay the excerpt'})
on('#notes',()=>current?notes():$('#index').click())
function show(n){
 let images=pages[current][9];plate=(n+images.length)%images.length;let [src,title,body]=images[plate]
 $('#folio').textContent='Plate　'+pad(plate+1)+' / '+pad(images.length);$('#plate').src=pic(src);$('#plate').alt=title;$('#plate').className='';$('#zoom').textContent='Zoom ＋'
 $('#caption strong').textContent=title;$('#caption p').textContent=body;$('#port').scrollTo(0,0);if(!viewer.open)viewer.showModal()
}
on('#art',()=>show(0));on('#done',()=>viewer.close());on('#left',()=>show(plate-1));on('#right',()=>show(plate+1))
$('#plate').onclick=$('#zoom').onclick=()=>{let big=$('#plate').classList.toggle('big');$('#zoom').textContent=big?'Fit':'Zoom ＋';let v=$('#port');v.scrollTo((v.scrollWidth-v.clientWidth)/2,(v.scrollHeight-v.clientHeight)/2)}
function turn(d){if(viewer.open)show(plate+d);else if(!dialog.open)go(current+d)}
document.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}}
let finger;document.ontouchstart=e=>{finger=e.touches.length===1&&!e.target.closest('button,a,input,#drawer,.big')?e.touches[0]:null}
document.ontouchend=e=>{if(!finger)return;let dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;if(Math.abs(dx)>62&&Math.abs(dy)<55)turn(dx>0?-1:1);finger=null}
function route(){if(location.hash==='#after-hours')return location.replace('./#after-hours');go(Math.max(0,pages.findIndex(p=>p[0]===location.hash.slice(1))),false,null)}
window.onpopstate=route;route()
const c=$('#sparks'),g=c.getContext('2d')
function dust(t){if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
g.clearRect(0,0,c.width,c.height);for(let j=1;j<=60;j++){let a=j*3.8+t*.0005,x=(j*181+24*Math.sin(a*.5))%c.width,y=c.height-(j*91+t*.009*(j%3+1))%c.height;g.fillStyle=j%4?'#ffc77a':'#86eaff';g.globalAlpha=.42+.35*Math.sin(a);g.beginPath();g.arc(x,y,.5+j%3*.47,0,7);g.fill()}if(meter&&!audio.paused&&!dialog.open&&!viewer.open){
 meter.getByteFrequencyData(samples)
 const r=$('#ticks').getBoundingClientRect()
 for(let i=0;i<110;i++){
  const height=samples[1+Math.floor((i/110)**2*100)]/255*14
  g.globalAlpha=.68;g.fillStyle=i<55?'#ffb471':'#7edff7'
  g.fillRect(r.left+i*r.width/110,r.top+r.height/2-height,Math.max(1,r.width/265),height*2)
 }
}
if(!reduce)requestAnimationFrame(dust)}
let meter,samples,soundContext
if(!reduce&&window.AudioContext&&location.protocol!=='file:'){
 document.addEventListener('click',e=>{
  if(!e.target.closest('#play,#toggle,#replay,#listenRain,.scorePlay,[data-i],#mute'))return
  try{
   if(!soundContext){
    soundContext=new AudioContext()
    meter=soundContext.createAnalyser();meter.fftSize=256;samples=new Uint8Array(meter.frequencyBinCount)
    soundContext.createMediaElementSource(audio).connect(meter);meter.connect(soundContext.destination)
   }
   soundContext.resume().catch(()=>{})
  }catch{}
 },true)
}
dust(0)


function study(book,images,score){
 const panel=document.createElement('section')
 const pair=score.cuts[0].plates.length===2
 panel.innerHTML='<h3>'+score.title+'</h3><p>'+score.intro+'</p><div class="studyStage" style="display:grid;gap:4px;grid-template-columns:'+(pair?'1fr 1fr':'1fr')+'"></div><div class="choices" style="display:flex;gap:5px;margin:12px 0"></div><p aria-live="polite" style="min-height:3.4em;margin:0"></p><button class="hot scorePlay" style="margin-bottom:1em"></button>'
 const stage=panel.querySelector('.studyStage'),choices=panel.querySelector('.choices'),caption=panel.querySelector('[aria-live]'),play=panel.querySelector('.scorePlay')
 let playing=false,active=-1
 const frames=score.cuts.map(c=>c.plates.map(n=>{
  const button=document.createElement('button'),img=new Image()
  button.dataset.p=n
  button.style.cssText='display:block;width:100%;padding:0;min-width:0;background:#02070d'
  img.src=pic(images[n][0]);img.alt='Enlarge '+images[n][1]
  img.style.cssText='display:block;width:100%;object-fit:contain;aspect-ratio:'+(pair?'4/5':'16/9')
  button.append(img)
  return button
 }))
 function select(i){
  if(active===i)return
  active=i
  stage.replaceChildren(...frames[i])
  caption.textContent=score.cuts[i].text
  Array.from(choices.children).forEach((b,k)=>{
   b.setAttribute('aria-pressed',k===i)
   b.style.color=k===i?'#08131c':'#f2e6d5'
   b.style.background=k===i?'#ffce99':'#ffffff0c'
  })
 }
 score.cuts.forEach((c,i)=>{
  const b=document.createElement('button')
  b.style.cssText='flex:1;padding:12px 2px;min-height:44px;letter-spacing:.05em'
  b.textContent=c.name;b.onclick=()=>{playing=false;select(i)}
  choices.append(b)
 })
 function sync(){
  play.textContent=audio.paused?'▶ Play the sequence':'Ⅱ Pause music'
  if(playing&&!viewer.open)select(Math.min(score.cuts.length-1,Math.floor(audio.currentTime*score.cuts.length/(audio.duration||24))))
 }
 play.onclick=()=>{
  if(!audio.paused){audio.pause();listen=false;return}
  if(!playing||audio.ended)audio.currentTime=0
  playing=true;start();sync()
 }
 function update(){sync();if($('#replay'))$('#replay').textContent=audio.paused?'▶ Replay the excerpt':'Ⅱ Pause'}
 const events=['timeupdate','pause','play','ended']
 events.forEach(e=>audio.addEventListener(e,update))
 dialog.addEventListener('close',()=>events.forEach(e=>audio.removeEventListener(e,update)),{once:true})
 select(0);sync();book.prepend(panel)
}

function pane(book,images){
 const panel=document.createElement('section')
 panel.innerHTML='<h3>On your side of the glass</h3><p>Wipe a path across the window. Listen for the guitar as the room comes back into focus.</p><div style="position:relative;overflow:hidden;aspect-ratio:16/9;background:#141920"><img alt="Mara behind the window" style="display:block;width:100%;height:100%"><canvas width="960" height="540" aria-label="Misted glass. Use Clear glass below to reveal the picture." style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair"></canvas></div><div class="links" style="margin:14px 0"><button class="hot" id="clearPane">Clear glass</button><button id="mist">Mist over</button><button data-p="0">Enlarge ↗</button></div><button class="hot" id="listenRain" style="margin-bottom:12px"></button>'
 const img=panel.querySelector('img'),c=panel.querySelector('canvas'),ctx=c.getContext('2d')
 function fog(){
  ctx.globalCompositeOperation='source-over'
  ctx.fillStyle='#aebdc5';ctx.fillRect(0,0,960,540)
  if(img.naturalWidth){ctx.save();ctx.filter='blur(24px)';ctx.drawImage(img,-40,-24,1040,588);ctx.restore()}
  ctx.fillStyle='#b5c6cf66';ctx.fillRect(0,0,960,540)
  for(let i=0;i<560;i++){
   const x=Math.random()*960,y=Math.random()*540,r=1+Math.random()*4
   ctx.fillStyle='#1a263031';ctx.beginPath();ctx.ellipse(x,y,r,r*1.25,0,0,7);ctx.fill()
   ctx.fillStyle='#fff7';ctx.fillRect(x-r*.55,y+r*.5,r,1.6)
  }
 }
 img.onload=fog;img.src=pic(images[0][0]);fog()
 function wipe(e){
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*540/r.height
  const m=ctx.createRadialGradient(x,y,18,x,y,71)
  m.addColorStop(0,'black');m.addColorStop(1,'transparent')
  ctx.globalCompositeOperation='destination-out';ctx.fillStyle=m;ctx.fillRect(x-72,y-72,144,144)
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);wipe(e)}
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))wipe(e)}
 panel.querySelector('#clearPane').onclick=()=>ctx.clearRect(0,0,960,540)
 panel.querySelector('#mist').onclick=fog
 const btn=panel.querySelector('#listenRain')
 btn.onclick=()=>$('#replay').click()
 function label(){btn.textContent=audio.paused?'▶ Listen to Rain on Glass':'Ⅱ Pause'}
 label();audio.addEventListener('play',label);audio.addEventListener('pause',label)
 dialog.addEventListener('close',()=>{audio.removeEventListener('play',label);audio.removeEventListener('pause',label)},{once:true})
 book.prepend(panel)
}
