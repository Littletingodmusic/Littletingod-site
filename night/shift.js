'use strict'
const $=s=>document.querySelector(s)
const audio=new Audio(), glass=$('canvas'), ctx=glass.getContext('2d',{willReadFrequently:true})
const rooms={glass:['rain','Rain on Glass',firstLight],works:['tick','Why Can’t I Line Up?',foundry],tin:['sun','Sunshine Chaos',()=>chase(0)]}
let room, song, pane, timer, ac, down, cleared
function read(key,fallback){
  try{return localStorage.getItem('night-'+key)||fallback}catch{return fallback}
}
function save(key,value){try{localStorage.setItem('night-'+key,value)}catch{}}
function show(image,label,title,copy,...actions){
  $('#scene').style.backgroundImage='url(../'+image+'.webp)'
  $('#label').textContent=label
  $('h2').textContent=title
  $('p').textContent=copy
  $('#controls').replaceChildren(...actions.map(([name,act])=>{
    const b=document.createElement('button')
    b.textContent=name
    b.onclick=act
    return b
  }))
  $('h2').focus({preventScroll:true})
}
function route(){
  stop()
  $("#scene").style.backgroundPosition=""
  room=location.hash.slice(1)
  if(!Object.hasOwn(rooms,room)) room=''
  document.body.dataset.page=room
  $('#room').hidden=!room
  $('#lobby').hidden=!!room
  $('#back').href=room?'./':'../'
  $('#back').textContent=room?'← Night Shift':'← Tower'
  glass.hidden=room!=='glass'
  $('#machine').hidden=room!=='works'
  window.scrollTo(0,0)
  if(!room)return
  const [key,title,start]=rooms[room]
  song=title
  $('#book').href='../book.html#'+key
  audio.preload='none'
  audio.src='../book/'+key+'.mp3'
  player()
  start()
}
function player(){
  $('#listen').textContent=(audio.paused?'▶ Play ':'Ⅱ Pause ')+song
}
audio.onplay=audio.onpause=audio.onended=player
$('#listen').onclick=()=>{
  if(!audio.paused)return audio.pause()
  silence()
  audio.play().catch(()=>{$('#listen').textContent='Retry preview'})
}
function stop(){audio.pause();silence();down=false}
window.onpagehide=stop
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
window.onhashchange=route

// A new pane of condensation for each still.
const panes=[
 ['10563','First Light','Wipe the mist from Mara’s window.'],
 ['10556','Let it pass','Follow the light across her glasses.'],
 ['10564','Morning','One last sweep across the valley.']
]
function firstLight(){pane=0;fog()}
function fog(){
  const [id,title,hint]=panes[pane]
  $('#scene').style.backgroundPosition=pane===0?'65% center':'center'
  cleared=false
  show('book/t'+id,'Rain on Glass　 /　 0'+(pane+1)+' of 03',title,hint,['Clear glass',reveal])
  glass.hidden=false
  glass.width=500
  glass.height=Math.round(500*glass.clientHeight/glass.clientWidth)
  const mist=ctx.createLinearGradient(0,0,500,glass.height)
  mist.addColorStop(0,'#152c42d9')
  mist.addColorStop(.55,'#9baeb9bf')
  mist.addColorStop(1,'#34536be6')
  ctx.fillStyle=mist
  ctx.fillRect(0,0,500,glass.height)
  for(let i=0;i<550;i++){
    const x=Math.random()*500,y=Math.random()*glass.height,r=.3+Math.random()*2
    ctx.fillStyle='#1b354444'
    ctx.beginPath()
    ctx.ellipse(x,y,r,r*1.45,0,0,7)
    ctx.fill()
    ctx.fillStyle='#ffffff88'
    ctx.fillRect(x-r/2,y,r,.7)
  }
  ctx.globalCompositeOperation='destination-out'
  ctx.lineWidth=64
  ctx.lineCap='round'
  ctx.beginPath()
  ctx.moveTo(215,glass.height*.38)
  ctx.lineTo(280,glass.height*.32)
  ctx.stroke()
}
function reveal(){
  if(cleared)return
  cleared=true
  down=false
  glass.hidden=true
  show('book/t'+panes[pane][0],'Rain on Glass　 /　 0'+(pane+1)+' of 03',panes[pane][1],
    ['“Rain on glass …”','“Let it pass …”','“Then the dark moved on at last / and the light came back to me.”'][pane],
    pane===2?['Begin again',firstLight]:['Next pane',()=>{pane++;fog()}])
}
let checks=0
function stroke(e){
  if(!down||cleared)return
  const b=glass.getBoundingClientRect()
  const x=(e.clientX-b.left)*500/b.width,y=(e.clientY-b.top)*glass.height/b.height
  ctx.lineTo(x,y)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x,y)
  if(++checks%4===0){
    const pixels=ctx.getImageData(0,0,500,glass.height).data
    let n=0
    for(let i=3;i<pixels.length;i+=196)if(!pixels[i])n++
    if(n*196>pixels.length*.28)reveal()
  }
}
glass.onpointerdown=e=>{
  down=true
  glass.setPointerCapture(e.pointerId)
  ctx.beginPath()
  stroke(e)
}
glass.onpointermove=stroke
glass.onlostpointercapture=()=>{down=false}

// Four tuned metal voices, eight eighth notes.
function silence(){
  clearInterval(timer)
  timer=null
  document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'))
  if(room==='works'&&$('#worksGrid'))$('#controls button').textContent='▶ Run beat'
}
function ring(row){
  ac??=new AudioContext()
  if(ac.state==='suspended')ac.resume()
  const t=ac.currentTime,f=[587.33,440,293.66,73.42][row]
  for(const partial of [1,2.71,4.1]){
    const o=ac.createOscillator(),g=ac.createGain()
    o.frequency.value=f*partial
    if(row===3)o.frequency.exponentialRampToValueAtTime(42*partial,t+.1)
    g.gain.setValueAtTime(.11/partial,t)
    g.gain.exponentialRampToValueAtTime(.0001,t+(row===3?.28:.65)/partial)
    o.connect(g).connect(ac.destination)
    o.start(t)
    o.stop(t+.7)
  }
}
function foundry(){
  show('media/tick','Why Can’t I Line Up?　 /　 08 steps','Tick’s Foundry','Tap the brass to mute it. Strike a dark tile to add a note.',
    ['▶ Run beat',run],['Shuffle',()=>fill(Array.from({length:32},()=>Math.random()<.32?'1':'0').join(''))],['Reset',()=>fill(seed)])
  const seed='00010001001000101000101010010010'
  $('#machine').innerHTML='<div id="worksGrid"></div><label class="tempo"><input aria-label="Tempo" type="range" min="70" max="164" value="112"><output></output></label>'
  const speed=$('input'),buttons=[]
  let step=0
  function fill(bits){
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',bits[i]==='1'))
    save('pattern',bits)
  }
  for(let i=0;i<32;i++){
    const b=document.createElement('button'),row=Math.floor(i/8)
    b.setAttribute('aria-label',['Bell','Pipe','Anvil','Drum'][row]+' step '+(i%8+1))
    b.onclick=()=>{
      const active=b.getAttribute('aria-pressed')==='true'
      b.setAttribute('aria-pressed',!active)
      if(!active&&!timer){audio.pause();ring(row)}
      save('pattern',buttons.map(el=>el.getAttribute('aria-pressed')==='true'?1:0).join(''))
    }
    buttons.push(b)
    $('#worksGrid').append(b)
  }
  fill(read('pattern',seed))
  function tick(){
    buttons.forEach((b,i)=>{
      b.classList.toggle('on',i%8===step)
      if(i%8===step&&b.getAttribute('aria-pressed')==='true')ring(Math.floor(i/8))
    })
    step=(step+1)%8
  }
  function run(){
    if(timer)return silence()
    audio.pause()
    ac??=new AudioContext()
    ac.resume()
    step=0
    tick()
    timer=setInterval(tick,30000/speed.value)
    $('#controls button').textContent='Ⅱ Stop beat'
  }
  speed.value=read('tempo',112)
  speed.oninput=()=>{
    $('output').textContent=speed.value+' BPM'
    save('tempo',speed.value)
    if(timer){clearInterval(timer);timer=setInterval(tick,30000/speed.value)}
  }
  speed.oninput()
}

// A short Sunshine Chaos side story. The three endings persist locally.
const pages=[
 ['cat','One small theft','You’re Tin. You’ve stolen the moon from a puddle. Emma is calling you and your paws are glowing.',['Take the rooftops',1],['Duck into the arcade',2]],
 ['sun','Up on the tiles','Every roof you touch lights up. Three streets back, Emma has figured out how to follow you. So has every dog in town.',['Jump for the river',3],['Wait for Emma',4]],
 ['bonus3','No loose change','A fortune machine offers you nine lives for the moon. You’ve only used one. Probably.',['Feed the machine',5],['Follow Emma’s whistle',4]],
 ['sun','High tide','The moon rolls off your tongue. The river rises six feet. For once, the fish are in the trees and you’re down here.'],
 ['cat','Finders keepers','Emma picks you up. You spit the moon into her palm. She puts it back in the sky with a throw you’ll spend the rest of your lives trying to catch.'],
 ['bonus3','Exact change','Eight more black cats tumble out. When Emma calls, all nine of you pretend you haven’t heard.']
]
function chase(i){
  const [art,title,copy,...options]=pages[i]
  const seen=new Set(read('endings',''))
  if(i>=3){seen.add(String(i));save('endings',[...seen].join(''))}
  show('media/'+art,'Sunshine Chaos　 /　 '+seen.size+' of 3 endings',title,copy,
    ...(options.length?options:[['Steal it again',0]]).map(([caption,next])=>[caption,()=>chase(next)]))
  $('#scene').style.backgroundPosition=art==='cat'?'45% center':'center'
}
route()
