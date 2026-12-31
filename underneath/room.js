(() => {
'use strict';
const $=id=>document.getElementById(id), media='media/';
const echoes=[
 {left:'gold-door.jpeg',right:'threshold.webp',lt:'A figure at the threshold',rt:'The hall of distance',la:'A figure framed by a narrow golden opening',ra:'Two figures separated by a monumental hall',text:'An opening can look like an invitation and still place an entire world between two people. These images use a similar gold aperture, but the distance changes the feeling.',song:'Fluent in Your Almost',url:'../music/fluent-in-your-almost/'},
 {left:'kneel.jpeg',right:'violet.webp',lt:'The weight of a single figure',rt:'The weight between two figures',la:'A crouching figure on a purple plain',ra:'A kneeling figure faces a distant standing figure',text:'A lowered body can say what a wide landscape cannot. One picture is almost entirely solitude; the other introduces a witness. Notice how the empty space becomes part of the feeling.',song:'Empty as the Night',url:'../music/empty-as-the-night/'},
 {left:'bridge.jpeg',right:'engine.webp',lt:'A bridge under the storm',rt:'A chamber of blue and gold',la:'A dark bridge beneath a blue storm',ra:'Figures inside an immense industrial chamber',text:'Blue light establishes distance; a small warm light gives the eye somewhere to go. The bridge and the chamber are different places, but both ask us to look beyond the foreground.',song:'Save Point',url:'../music/save-point/'}
];
function setImage(el,src,alt){el.src=media+src;el.alt=alt;el.classList.toggle('screenstill',src.endsWith('.jpeg'));}
function selectEcho(i){const x=echoes[i];setImage($('left-img'),x.left,x.la);setImage($('right-img'),x.right,x.ra);$('left-title').textContent=x.lt;$('right-title').textContent=x.rt;$('echo-text').textContent=x.text;$('echo-song').textContent='Hear a related film: '+x.song+' ↗';$('echo-song').href=x.url;document.querySelectorAll('[data-echo]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.echo===i)));$('echo-note').open=false}
document.querySelectorAll('[data-echo]').forEach(b=>b.addEventListener('click',()=>selectEcho(+b.dataset.echo)));
const sheets={
 a:{file:'sheet-a.webp',label:'The journey',details:[
  {x:0,y:0,w:274,h:216,title:'The glance',alt:'Close-up of a traveler looking away',note:'The rain-soaked face and turned eyes carry a different feeling than a full-body action shot. Intimacy can be movement too.'},
  {x:0,y:217,w:557,h:264,title:'The small boat',alt:'The traveler rowing across dark water under a moon',note:'See how the long reflection and distant fires pull the world open. The body is small enough for the landscape to become part of the action.'},
  {x:0,y:484,w:344,h:232,title:'Almost submerged',alt:'Only the eyes and wet hair visible above the water',note:'The water removes most of the body. A small visible expression holds the tension that a grand gesture would lose.'},
  {x:605,y:719,w:315,h:303,title:'The moment alone',alt:'The traveler leaning against stone with his eyes cast downward',note:'A lowered gaze changes the emotional temperature. The rough stone and rain have not changed; the way the character occupies them has.'}
 ]},
 b:{file:'sheet-b.webp',label:'The encounter',details:[
  {x:303,y:0,w:461,h:296,title:'Out of reach',alt:'A traveler watches a luminous figure on stone steps',note:'The doorway aligns with the figure, but the foreground shoulder is heavy and dark. The frame itself makes the distance tangible.'},
  {x:504,y:299,w:260,h:203,title:'A question in the eyes',alt:'A wet-faced traveler looking upward with parted lips',note:'A slight tilt of the face changes the moment. No new world is needed for the emotion to become different.'},
  {x:985,y:504,w:338,h:237,title:'Across the corridor',alt:'A distant figure framed by repeating stone arches',note:'The repeated arches act like steps between the people. The obstruction is not just an object; the space does some of the storytelling.'},
  {x:648,y:744,w:338,h:279,title:'What is left',alt:'A crouched traveler covers his face in a blue-lit cavern',note:'The image strips away the pursuit and lets the posture hold the scene. What remains when motion stops?'}
 ]}
};
let sheet='a', detail=0;
function renderDetail(){const s=sheets[sheet], d=s.details[detail], frame=$('detail-art'), im=$('detail-img');im.src=media+s.file;im.alt=d.alt;frame.style.aspectRatio=d.w+' / '+d.h;im.style.width=(1536/d.w*100)+'%';im.style.left=(-d.x/d.w*100)+'%';im.style.top=(-d.y/d.h*100)+'%';$('detail-title').textContent=d.title;$('detail-note').textContent=d.note;$('detail-count').textContent=(detail+1)+' / '+s.details.length;document.querySelectorAll('.marker').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===detail)))}
function setSheet(key){sheet=key;detail=0;const s=sheets[sheet];$('sheet-img').src=media+s.file;$('sheet-img').alt='Working storyboard: '+s.label;$('full-sheet').href=media+s.file;$('markers').replaceChildren();s.details.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.className='marker';b.textContent=i+1;b.style.left=(d.x+d.w/2)/1536*100+'%';b.style.top=(d.y+d.h/2)/1024*100+'%';b.setAttribute('aria-label','Inspect '+d.title);b.addEventListener('click',()=>{detail=i;renderDetail()});$('markers').append(b)});document.querySelectorAll('[data-sheet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sheet===sheet)));renderDetail()}
document.querySelectorAll('[data-sheet]').forEach(b=>b.addEventListener('click',()=>setSheet(b.dataset.sheet)));$('prev-detail').onclick=()=>{detail=(detail+sheets[sheet].details.length-1)%sheets[sheet].details.length;renderDetail()};$('next-detail').onclick=()=>{detail=(detail+1)%sheets[sheet].details.length;renderDetail()};setSheet('a');
const fragments=[
 {file:'storm.jpeg',title:'The storm',alt:'Golden light cuts through violet clouds'},
 {file:'face.jpeg',title:'The glance',alt:'Red-haired traveler turning toward a blue night sky'},
 {file:'crossing.jpeg',title:'The crossing',alt:'A tiny traveler between ruined structures'},
 {file:'spark.jpeg',title:'The spark',alt:'A violet luminous structure amid broken ground'},
 {file:'wing.jpeg',title:'The flare',alt:'A silhouette against a golden wing-like glow'},
 {file:'cuff.jpeg',title:'The trace',alt:'A copper sleeve with a teal detail'},
 {file:'bridge.jpeg',title:'The distance',alt:'Dark bridge beneath a blue storm'},
 {file:'walk.jpeg',title:'The departure',alt:'Figure walking down a dim passage'}
];
let chosen=[],timer=null,playing=false;
function selectFrag(i){if(playing)stop(false);const at=chosen.indexOf(i);if(at>=0)chosen.splice(at,1);else if(chosen.length<3)chosen.push(i);else{$('projection-status').textContent='Three selected. Remove one before choosing another.';return}renderSequence();if(chosen.length){const f=fragments[chosen.at(-1)];setImage($('projection-img'),f.file,f.alt);$('projection-id').textContent=f.title}else resetProjection()}
function resetProjection(){setImage($('projection-img'),'bridge.jpeg','A storm-lit bridge');$('projection-id').textContent='Waiting for a signal'}
function renderSequence(){document.querySelectorAll('.fragment').forEach((b,i)=>b.setAttribute('aria-pressed',String(chosen.includes(i))));$('sequence').replaceChildren();for(let i=0;i<3;i++){const b=document.createElement('button');b.className='slot'+(i<chosen.length?' filled':'');b.type='button';b.disabled=i>=chosen.length;b.textContent=i<chosen.length?fragments[chosen[i]].title:'—';b.setAttribute('aria-label',i<chosen.length?'Remove '+fragments[chosen[i]].title:'Empty slot');b.onclick=()=>selectFrag(chosen[i]);$('sequence').append(b)}$('play').disabled=chosen.length!==3;$('play').textContent=playing?'Stop':'Project';$('projection-status').textContent=chosen.length===3?'Ready. Play your three-frame silent transmission.':'Choose '+(3-chosen.length)+' more fragment'+(chosen.length===2?'':'s')+'.'}
function stop(complete){clearTimeout(timer);timer=null;playing=false;$('play').textContent='Project';$('projection-status').textContent=complete?'Transmission complete. Make another sequence or return to the music.':'Projection stopped.';}
function play(){if(playing){stop(false);return}if(chosen.length!==3)return;playing=true;$('play').textContent='Stop';let i=0;const seq=[...chosen];function step(){const f=fragments[seq[i]];setImage($('projection-img'),f.file,f.alt);$('projection-id').textContent=f.title;$('projection-status').textContent='Projecting '+(i+1)+' of 3 · '+f.title;i++;timer=setTimeout(()=>i===3?stop(true):step(),2400)}step()}
fragments.forEach((f,i)=>{let b=document.createElement('button');b.type='button';b.className='fragment';b.setAttribute('aria-pressed','false');b.innerHTML='<div class="thumb"><img loading="lazy" alt=""></div><span></span>';setImage(b.querySelector('img'),f.file,f.alt);b.querySelector('span').textContent=f.title;b.onclick=()=>selectFrag(i);$('fragments').append(b)});$('play').onclick=play;$('reset').onclick=()=>{stop(false);chosen=[];renderSequence();resetProjection()};renderSequence();
})();
