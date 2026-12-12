const $=id=>document.getElementById(id);

const I=n=>'./'+n+'.jpg';
const work=[
["Rajkumari Amrit Kaur College of Nursing","Lajpat Nagar, New Delhi. Acoustics, lighting, seating and interiors for the college auditorium.",I('rajkumari-nursing')],
["Brahma Kumaris Diamond Hall","Shantivan, Abu Road, Rajasthan. A very large hall with long seating blocks and stage lighting.",I('brahma-kumaris')],
["Apeejay School, Mahavir Marg","Civil Lines, Jalandhar, Punjab. Acoustic wall panels, stage lighting and balcony seating.",I('apeejay-jalandhar')],
["Apeejay School, Faridabad","Sector 15, Urban Estate, Faridabad, Haryana. A two-level hall with balcony seating and stage lighting.",I('apeejay-faridabad')],
["Army Institute of Management","New Town, Rajarhat, Kolkata, West Bengal. Seating, wall acoustics and lighting.",I('army-institute-kolkata')],
["Town Hall, Hanumangarh","Hanumangarh, Rajasthan. Striped acoustic walls, wood stage and comfort seating.",I('town-hall-hanumangarh')]];

// Clean hall photos (no text on them) used for the hero, tiles and carousel
const clean=[I('hall-wood-logo'),I('hall-navy'),I('hall-curved')];
const loop=clean.concat(work.map(w=>w[2]));
const ph=(src,t)=>`<div class="ph" style="background-image:url('${src}')" role="img" aria-label="${t}"></div>`;

function showWork(){
$('track').innerHTML=loop.concat(loop).map(s=>ph(s,'Auditorium project')).join('');
$('gallery').innerHTML=work.map((w,i)=>`<div class="zig" id="proj${i}">${ph(w[2],w[0])}<div><h3>${w[0]}</h3><p>${w[1]}</p></div></div>`).join('');
}

showWork();

const cards=a=>a.map(x=>`<div class="box"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('');

$('srv').innerHTML=cards([
["Consultancy and design","We study your space, audience and budget, then prepare layouts, sightline checks, capacity options and a phased plan before money is spent on construction."],
["Acoustics","Reverberation control, echo removal and sound isolation, using suitable absorbers, diffusers, doors and ceiling panels so outside noise stays out."],
["Audio visual","Speakers, microphones, mixers, projectors, screens and LED walls selected for the room size, with a control position that operators can use easily."],
["Interiors and seating","Chair selection, row spacing, aisles, wall finishes, carpets, stage flooring and curtains that look good and meet fire and acoustic needs."],
["Services engineering","Air conditioning, house and stage lighting, load calculation, panels, cabling and backup power, coordinated so they do not clash on site."],
["Site support","Drawing review, vendor comparison, quality checks during installation, system tuning, testing and handover with operator guidance."]
]);

$('qual').innerHTML=cards([
["Speakers","Even coverage to every seat, including under the balcony. Check speech clarity, loudness at the back row and freedom from feedback. Concerts also need subwoofers and stage monitors."],
["Chairs","Cushioned, fire-retardant, quiet tip-up seats with good back support. Check width, row spacing, fabric wear, warranty and spare part availability."],
["AC","Sized for a full house plus lighting heat. Large ducts and slow air speed keep it quiet, and zones let the balcony and stage be controlled separately."],
["Projector screen","Size and brightness matched to the farthest viewer and the room light. Large or bright halls may be better served by an LED wall."],
["Visibility","A raked floor and staggered rows keep heads out of the way. Sightlines are checked from the front, sides, back row and balcony."],
["Stage lighting","Front, side and back light with colour, dimming and saved scenes, mounted on bars that can be reached safely."],
["LED lights","Flicker-free, dimmable house, aisle and step lights that save power and run cool."],
["Electrical system","Load-calculated panels, proper earthing, separate audio circuits, surge protection and generator or UPS backup."]
]);

$('tbl').innerHTML=[
["Specification","Concert","Theatre","Multipurpose","Conference"],
["Reverberation time","1.6–2.0 s","0.9–1.2 s","1.2–1.5 s","0.8–1.0 s"],
["Sound priority","Music fullness","Voice clarity","Flexibility","Speech"],
["Lighting","Show effects","Scene control","Presets","Even, bright"],
["Visual","LED side screens","Minimal","Screen or LED","LED wall"]
].map((r,i)=>'<tr>'+r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')+'</tr>').join('');

// ================= SEATING VISUALIZER =================

function seats(){
const n=+$('n').value;
const b=$('bal').checked?Math.round(n*.3):0;
const m=n-b;

$('nv').textContent=n;
$('split').textContent=`Main floor ${m}, balcony ${b}. Each dot is one seat.`;

let h='<rect x="150" y="4" width="300" height="24" rx="4" fill="var(--gold)"/>',y=48;

const block=(c,col)=>{
for(let i=0;i<c;i++){
const k=i%40;
h+=`<circle cx="${20+k*14+(k>19?14:0)}" cy="${y+Math.floor(i/40)*12}" r="4" fill="${col}"/>`;
}
y+=Math.ceil(c/40)*12;
};

block(m,'var(--red)');
if(b){
y+=24;
block(b,'var(--gold)');
}

$('plan').setAttribute('viewBox',`0 0 600 ${y+8}`);
$('plan').innerHTML=h;
}

$('n').oninput=$('bal').onchange=seats;
seats();

// ================= AUDITORIUM PLANNER =================

const SEAT=[[.5,.9],[.55,1],[.6,1.1]];

const RT={
Concert:[1.6,2],
Theatre:[.9,1.2],
Multipurpose:[1.2,1.5],
Conference:[.8,1],
'Lecture hall':[.7,1],
Cinema:[.4,.6]
};

const VS={
Concert:[8,12],
Theatre:[4,6],
Multipurpose:[5,7],
Conference:[3,5],
'Lecture hall':[3,5],
Cinema:[3,5]
};

let PLAN={};

function planner(){

const c=+$('pc').value;
const t=$('pt').value;
const L=+$('pl').value;
const W=+$('pw').value;
const H=+$('ph').value;
const S=+$('ps').value;
const k=+$('pk').value;
const rk=+$('pf').value;
const na=+$('pa').value;

const [sw,pt]=SEAT[k];
const dep=L-S-4;
const uw=W-.4-na*1.2;
const rows=Math.floor(dep/pt);
const spr=Math.floor(uw/sw);
const wc=Math.max(2,Math.ceil(c*.01));

const fit=Math.max(0,rows*spr-wc);
const short=c-fit;
const V=L*W*H;
const vs=V/c;
const [v1,v2]=VS[t];
const [r1,r2]=RT[t];
const far=2+rows*pt;
const rise=rk?rows*.12:0;
const bal=short>0&&H>=7.5?Math.min(short,Math.round(fit*.35)):0;

const A=.161*V/((r1+r2)/2);
const tr1=c/10;
const tr2=c/8;
const fa=(2.5*c+.3*W*(L-S))*3.6;
const blk=Math.floor(spr/(na+1));

PLAN={c,t,L,W,H,S,fit,short,rows,spr,vs:+vs.toFixed(1),A:Math.round(A),bal,far:+far.toFixed(1),rise:+rise.toFixed(1)};

if(!(c>0&&dep>0&&uw>0&&rows>0&&spr>0)){
$('out').innerHTML='<p>The room is too small for this stage depth and aisles. Make the room longer or wider, or reduce the stage depth.</p>';
PLAN.fit=0;
return;
}

const ck=[];
const add=(ok,m)=>ck.push(`<li class="${ok?'ok':'no'}">${ok?'✓':'!'} ${m}</li>`);

add(short<=0,short<=0?
`Your target of ${c} seats fits on the main floor.`:
short<=bal?
`${short} seats short on the main floor. A balcony of about ${bal} seats could close the gap.`:
`${short} seats short${H<7.5?' and the ceiling is too low for a balcony (about 7.5 m is needed)':''}. Enlarge the room, lower the target or choose a smaller seat class.`);

add(vs>=v1&&vs<=v2*1.15,
`Volume is ${vs.toFixed(1)} m³ per seat. For ${t.toLowerCase()} the usual range is ${v1}–${v2}. ${vs<v1?'Too small: sound will feel dull and air will get stale. Raise the ceiling.':vs>v2*1.15?'Large: reverberation will run long, so plan more absorption.':'Good.'}`);

add(far<=(t=='Cinema'||t=='Concert'?30:22),
`The farthest seat is about ${far.toFixed(1)} m from the stage edge.${far>22?' Faces are hard to read beyond about 22 m. Consider a balcony or LED screens.':''}`);

if(rk){
add(H-rise>=3.2,
`Raked floor rises about ${rise.toFixed(1)} m by the back row, leaving ${(H-rise).toFixed(1)} m of headroom.${H-rise<3.2?' Too tight: raise the ceiling or use a flat floor.':''}`);
}else{
add(rows<=8||t=='Conference',
`Flat floor: ${rows} rows. Beyond about 8 rows people see over heads poorly. ${rows>8?'A raked floor is recommended.':'Fine.'}`);
}

add(blk<=14,
`About ${blk} seats between aisles per row.${blk>14?' Long rows usually need wider row spacing or extra aisles. Check local code.':''}`);

$('out').innerHTML=`
<h3>About ${fit} seats fit on the main floor</h3>
<div class="grid mt">
<div class="mc"><b>${rows} × ${spr}</b><small>rows × seats per row</small></div>
<div class="mc"><b>${wc}</b><small>wheelchair spaces (typical allowance, included)</small></div>
<div class="mc"><b>${Math.round(V)} m³</b><small>room volume</small></div>
<div class="mc"><b>${r1}–${r2} s</b><small>target reverberation, ${t.toLowerCase()}</small></div>
<div class="mc"><b>~${Math.round(A)} m²</b><small>sabins of absorption needed for the mid target</small></div>
<div class="mc"><b>${tr1.toFixed(0)}–${tr2.toFixed(0)} TR</b><small>indicative cooling, to be confirmed by a heat-load calculation</small></div>
<div class="mc"><b>${Math.round(fa)} m³/h</b><small>minimum fresh air (2.5 L/s per person + 0.3 L/s per m²)</small></div>
</div>
<ul class="ck">${ck.join('')}</ul>
<small>Early planning estimate. Exits, aisle widths, sightlines, structure, fire and local codes need a site study.</small>`;
}

['pc','pt','pl','pw','ph','ps','pk','pf','pa'].forEach(i=>$(i).oninput=planner);
planner();

// ================= THEME DESIGNER =================

const PRE=['#1e3a6e','#7a1f2e','#2b2b2e','#1f6f6a','#c58b1f','#2f5d3a','#d9701f'];

$('sw').innerHTML+=PRE.map(c=>`<button type="button" class="sw" style="background:${c}" aria-label="Seat colour ${c}" data-c="${c}"></button>`).join('');

$('sw').onclick=e=>{
const c=e.target.dataset.c;
if(c){
$('tc').value=c;
theme();
}
};

let TH={};

function theme(){

const g=i=>$(i).value;
const tx=i=>$(i).selectedOptions[0].text;

const s=g('ts');
const col=g('tc');
const wl=g('tw');
const pat=g('tp');
const ce=g('tr');
const cu=g('tk');
const st=g('tg');
const sf=g('tf');
const sc=g('tv');
const li=g('tl');

const r={Modern:3,Classic:7,Minimalist:1,'Art Deco':2,Heritage:8}[s];
const trim=s=='Art Deco'||s=='Heritage'||s=='Classic'?'#c9983f':'#8a8a8a';

const pf=pat=='Diamond panels'?
'<path d="M0 12L12 0L24 12L12 24Z" fill="#fff" opacity=".2"/>':
pat=='Vertical slats'?
'<rect width="5" height="24" fill="#000" opacity=".25"/>':
pat=='Diagonal stripes'?
'<path d="M-4 28L28 -4M8 32L40 0" stroke="#fff" stroke-width="7" opacity=".16"/>':'';

let h=`<defs>
<pattern id="pt" width="24" height="24" patternUnits="userSpaceOnUse">${pf}</pattern>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${li}" stop-opacity=".5"/>
<stop offset="1" stop-color="${li}" stop-opacity="0"/>
</linearGradient>
</defs>
<rect width="600" height="340" fill="#15131a"/>`;

h+=`<path d="M0 0H600V34L490 62H110L0 34Z" fill="${ce}"/>
<path d="M110 62H490" stroke="${trim}" stroke-width="3"/>`;

for(const x of[170,260,340,430]){
h+=`<circle cx="${x}" cy="48" r="4" fill="#fff" opacity=".85"/>`;
}

for(const m of['M0 34L110 62V196L0 250Z','M600 34L490 62V196L600 250Z']){
h+=`<path d="${m}" fill="${wl}"/><path d="${m}" fill="url(#pt)"/>`;
}

h+=`<rect x="110" y="62" width="380" height="134" fill="#14121a"/>`;

if(sc=='LED wall'){
h+='<rect x="190" y="82" width="220" height="92" fill="#0b0c12" stroke="#444"/><path d="M190 82h220v10H190z" fill="#222a44"/>';
}else if(sc=='Projector screen'){
h+='<rect x="195" y="80" width="210" height="94" fill="#f4f4f4"/>';
}

if(st!='Open platform'){
const p=st=='Proscenium'?24:14;
h+=`<rect x="110" y="62" width="${p}" height="134" fill="${cu}"/>
<rect x="${490-p}" y="62" width="${p}" height="134" fill="${cu}"/>`+
(st=='Proscenium'?`<rect x="110" y="62" width="380" height="16" fill="${cu}"/><path d="M110 78H490" stroke="${trim}" stroke-width="2"/>`:'');
}

h+=`<path d="M215 62L150 196H250ZM385 62L350 196H450Z" fill="url(#fl)"/>
<path d="M0 250L110 196H490L600 250V340H0Z" fill="#1c1a22"/>`;

h+=st=='Thrust'?
`<path d="M110 196H490V210H410V244H190V210H110Z" fill="${sf}"/>`:
st=='Apron'?
`<path d="M110 196H490V214H520V228H80V214H110Z" fill="${sf}"/>`:
`<rect x="110" y="196" width="380" height="16" fill="${sf}"/>`;

if(window.BAL){
for(const sd of[0,1]){
h+=`<path d="${sd?'M600 118L490 128V148L600 160Z':'M0 118L110 128V148L0 160Z'}" fill="#000" opacity=".6"/>`;
for(let i=0;i<3;i++){
h+=`<rect x="${sd?496+i*32:78-i*32}" y="120" width="24" height="14" rx="3" fill="${col}"/>`;
}
}
}

for(let y=0;y<3;y++){
const w=34+y*9;
const gp=7+y*2;
const yy=262+y*27;
const n=Math.floor(280/(w+gp));

for(const sd of[-1,1]){
for(let i=0;i<5;i++){
const x=300+sd*(26+y*5)+(sd<0?-(i+1)*(w+gp)+gp:i*(w+gp));
h+=`<rect x="${x}" y="${yy}" width="${w}" height="${22+y*4}" rx="${r}" fill="${col}" stroke="#0007"/>`;
}
}
}

h+=`<path d="M276 255H324L338 340H262Z" fill="${trim}" opacity=".25"/>`;

const sum=`${s} style, ${tx('tw').toLowerCase()}${pat=='Plain'?'':' with '+pat.toLowerCase()}, ${tx('tr').toLowerCase()} ceiling, ${st.toLowerCase()} stage with ${tx('tk').toLowerCase()} curtains, ${sc.toLowerCase()}, ${tx('tl').toLowerCase()} lighting.`;

TH={s,col,wall:tx('tw'),pat,ceil:tx('tr'),curtain:tx('tk'),stage:st,floor:tx('tf'),backdrop:sc,light:tx('tl')};

$('board').innerHTML=`<svg viewBox="0 0 600 340" style="margin:0 auto;max-width:720px;width:100%">${h}</svg><p style="padding:0 14px">${sum}</p>`;

$('tmail').href='mailto:info@auditoriumworks.com?subject=Auditorium theme&body='+encodeURIComponent('My theme: '+sum+'\nSeat colour: '+col+'\nHall: '+PLAN.c+' seats, '+PLAN.L+' x '+PLAN.W+' m');
}

$('theme').oninput=theme;
theme();

// ================= AUDIT-AI CHATBOT =================

// Real AI: works inside claude.ai previews; on your own hosting set window.AUDIT_AI_ENDPOINT='/api/chat' (see api/chat.js)

const SYS=`You are AUDIT-AI, the assistant on the Auditorium Works website. Auditorium Works is an Indian turnkey auditorium company (offices in New Delhi, Mumbai, Canada, USA) covering consultancy and design, acoustics, audio-visual, stage lighting, stage machinery, seating, interiors, services engineering (AC, electrical), BOQ and tender support, renovation, and site execution. Contact: info@auditoriumworks.com, +91 90150 60000, 1800 200 6000. Projects: Rajkumari Amrit Kaur College of Nursing (Delhi), Brahma Kumaris Diamond Hall (Abu Road), Apeejay School Jalandhar and Faridabad, Army Institute of Management Kolkata, Town Hall Hanumangarh.
Answer like a senior auditorium consultant: clear, practical, friendly, 2-6 short sentences or a short list. Use real planning numbers (reverberation targets: concert 1.6-2.0 s, theatre 0.9-1.2, multipurpose 1.2-1.5, conference 0.8-1.0, lecture 0.7-1.0, cinema 0.4-0.6; volume per seat: speech 3-5 m3, multipurpose 5-7, concert 8-12; Sabine A=0.161V/T; fresh air 2.5 L/s per person + 0.3 L/s per m2; row pitch 0.9-1.1 m; seat width 0.5-0.6 m; aisles about 1.2 m; raked floor about 0.12 m rise per row; balcony needs roughly 7.5 m ceiling). Label figures as indicative. Never invent prices, delivery dates, discounts or client facts; for quotes or site-specific decisions point to the email or phone and say a site study is needed. Statutory, structural, fire and electrical approvals need licensed professionals. If asked something unrelated to auditoriums, answer briefly and steer back. Use the visitor's current planner and theme choices when relevant.`;

const kb=[
[/\b(hi|hello|hey|namaste)\b/,"Hello! I can help with seating capacity, acoustics, AV, lighting, AC, budget, renovation and our projects. What are you planning?"],
[/capacity|how many seats|seats?\b|balcony|row/,()=>PLAN.fit?`With your current planner inputs about ${PLAN.fit} seats fit on the main floor (${PLAN.rows} rows × ${PLAN.spr}). ${PLAN.short>0?`You are ${PLAN.short} short${PLAN.bal?`; a balcony of about ${PLAN.bal} seats could close it`:''}.`:'Your target fits.'} Change the room size or seat class in "Build your auditorium" to test options.`:'Use the planner: it works out rows, seats per row, aisles and wheelchair spaces from your room size.'],
[/reverb|rt60|echo|acoustic|sound|absor/,()=>`For ${PLAN.t||'your hall type'} aim for ${(RT[PLAN.t]||[1.2,1.5]).join('–')} s reverberation. ${PLAN.A?`At your room volume (${Math.round(PLAN.L*PLAN.W*PLAN.H)} m³) that means roughly ${PLAN.A} m² of absorption (Sabine, A = 0.161 V / T). `:''}Echo is usually cured with absorbers on the rear wall and diffusers on side walls and ceiling; isolation needs sealed doors and a floated or isolated ceiling.`],
[/speaker|pa\b|line array|microphone|mixer|av\b|audio|projector|screen|led wall/,"Speakers are chosen for even coverage to every seat, including under the balcony. Check speech clarity (STI above about 0.6), loudness at the back row and feedback margin. Screens: use LED when ambient light is high or the room is deep; a projector suits darker rooms up to a moderate size."],
[/chair|seat (type|class|size)|seating/,"Prefer cushioned, fire-retardant, quiet tip-up seats. Typical width is 50–60 cm and row spacing 90–110 cm. Check fabric rub count, warranty and spare-part availability, and keep wheelchair spaces on level routes."],
[/\bac\b|air ?con|hvac|cooling|ventilat|tr\b/,()=>`Cooling for an auditorium is driven by people and lights. A planning range is 1 TR per 8–10 seats${PLAN.c?` (about ${(PLAN.c/10).toFixed(0)}–${(PLAN.c/8).toFixed(0)} TR for ${PLAN.c} seats)`:''}, but a heat-load calculation is needed. Use large ducts, low air speed and zones so the stage and balcony can be controlled separately.`],
[/light|led|dimmer|dmx|spot/,"Stage lighting needs front, side and back light with dimming and saved scenes on bars you can reach safely. House, aisle and step lights should be flicker-free LED and dimmable. All circuits are load-calculated with proper earthing and surge protection."],
[/safe|fire|exit|wheelchair|access|rigging/,"Exits, fire alarm and suppression, emergency lighting, wheelchair spaces and rigging loads are planned at design stage. Final approvals must follow your local building code and fire department."],
[/cost|price|budget|quote|rate|how much|estimate/,"Cost depends on size, seat class, acoustics, AV and stage systems, so I can't quote a number here. Send room size, seats and city to info@auditoriumworks.com or call +91 90150 60000 for a BOQ-based estimate."],
[/renovat|old hall|existing|restor|upgrade/,"Yes, existing halls can be upgraded in phases: acoustics, wiring, seating, lighting and finishes. A site study first finds the echo, sightline, comfort and wiring problems."],
[/project|portfolio|work|client/,"Recent work includes Rajkumari Amrit Kaur College of Nursing (Delhi), Brahma Kumaris Diamond Hall (Abu Road), Apeejay Schools (Jalandhar, Faridabad), Army Institute of Management (Kolkata) and Town Hall Hanumangarh. See the Our work page."],
[/stage|curtain|rigging|proscenium|thrust/,"Stage choice follows use: proscenium for drama and formal events, thrust or apron for closer audience contact, open platform for talks. We design rigging, curtains, flooring and lighting together."],
[/contact|phone|email|call|office|address|reach/,"Email info@auditoriumworks.com or call +91 90150 60000 / 1800 200 6000. Offices: New Delhi (head office), Mumbai, Canada and USA."],
[/theme|colour|color|design|interior|wall/,()=>TH.s?`Your current theme: ${TH.s} style, ${TH.wall.toLowerCase()}, ${TH.curtain.toLowerCase()} curtains, ${TH.light.toLowerCase()} lighting. Try other walls, patterns and ceilings in "Design your theme", then use Email this design.`:'Use "Design your theme" to try walls, patterns, ceilings, curtains, stage and lighting.']
];

const hist=[];
const ctx=()=>`Visitor's current planner: ${JSON.stringify(PLAN)}. Current theme: ${JSON.stringify(TH)}.`;

async function llm(msgs){
try{
const sm=window.claude&&await claude.use('sample');
if(sm){
const r=await sm([
{role:'user',content:SYS+'\n'+ctx()+'\nConversation so far will follow. Reply as AUDIT-AI.'},
{role:'assistant',content:'Understood.'},
...msgs
],{cache:false,modelTier:'quick'});
return r.text;
}
}catch(e){}

if(window.AUDIT_AI_ENDPOINT){
try{
const r=await fetch(AUDIT_AI_ENDPOINT,{
method:'POST',
headers:{'content-type':'application/json'},
body:JSON.stringify({system:SYS+'\n'+ctx(),messages:msgs})
});
const d=await r.json();
if(d.text)return d.text;
}catch(e){}
}
return null;
}

$('fab').onclick=()=>$('chat').style.display=$('chat').style.display=='block'?'none':'block';

const say=(t,c)=>{
const p=document.createElement('p');
p.className=c;
p.textContent=t;
$('log').append(p);
$('log').scrollTop=1e6;
return p;
};

async function ask(){
const t=$('q').value.trim();
if(!t)return;

$('q').value='';
say(t,'u');
hist.push({role:'user',content:t});

const w=say('Thinking…','a');

let a=await llm(hist.slice(-8));

if(!a){
const k=kb.find(k=>k[0].test(t.toLowerCase()));
a=k?(typeof k[1]=='function'?k[1]():k[1]):
"I can help with seating capacity, acoustics, AV, lighting, AC, safety, renovation and our projects. For anything specific, email info@auditoriumworks.com or call +91 90150 60000.";
}

w.textContent=a;
hist.push({role:'assistant',content:a});
$('log').scrollTop=1e6;
}

$('send').onclick=ask;
$('q').onkeydown=e=>{if(e.key=='Enter')ask()};

document.querySelectorAll('details a').forEach(a=>a.onclick=()=>a.closest('details').open=false);

// ================= 3D HALL BACKGROUND =================

// FIX: Check that the canvas exists before using its context.

const cv=$('c');
const x=cv&&cv.getContext?cv.getContext('2d'):null;
let mx=0;

addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5);

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

function draw(t){
if(!cv||!x)return;

const W=cv.width=cv.clientWidth;
const H=cv.height=cv.clientHeight;
const f=W*.6+200;

x.clearRect(0,0,W,H);

for(let r=11;r>=0;r--){
const z=2+r*.8;
const k=f/z;
const zz=13-r;
const d=2+zz*.75;
const s=f/d;

for(let i=-9;i<=9;i++){
const px=W/2+(i*.8-mx*2)*s;
const py=H*.22+(1.4+d*.08)*s+(still?0:Math.sin(t/900+i/3+r)*2);

x.fillStyle=`hsl(0 0% ${14+r*3}%)`;
x.beginPath();
x.roundRect(px-s*.3,py,s*.6,s*.6,s*.18);
x.fill();
}
}

if(!still)requestAnimationFrame(draw);
}

draw(0);

// ================= PAGE ROUTING =================

const all=[...document.querySelectorAll('header,section')];

const P=['home','work','services','services','services','plan','plan','plan','plan','services','services','reviews','contact'];

let cur;

function route(){

const t=$(location.hash.slice(1));
const i=Math.max(0,all.indexOf(t&&t.closest('header,section')));
const g=P[i];

// FIX: Use "auto" instead of the unsupported "instant" scroll behaviour.
const o={behavior:g!=cur?'auto':'smooth'};

cur=g;

all.forEach((e,j)=>e.style.display=P[j]==g?'':'none');

if(t&&t!==all[i]){
t.scrollIntoView(o);
}else if(P.indexOf(g)==i){
scrollTo({top:0,behavior:o.behavior});
}else{
all[i].scrollIntoView(o);
}

if(still&&!i)draw(0);

window.reveal&&reveal();
}

addEventListener('hashchange',route);
route();

const end=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-10;
const cue=()=>$('down').textContent=end()?'Back to top ↑':'Scroll down ↓';

$('down').onclick=()=>scrollTo({
top:end()?0:scrollY+innerHeight*.8,
behavior:'smooth'
});

addEventListener('scroll',cue);
addEventListener('hashchange',cue);

$('contact').addEventListener('input',()=>{
const n=document.querySelectorAll('#ready :checked').length;
$('pr').value=n;
$('pt2').textContent=n+' of 6 ready';

$('mail').href='mailto:info@auditoriumworks.com?subject=Auditorium enquiry&body='+encodeURIComponent(
'Name: '+$('en').value+'\nProject: '+$('eh').value
);
});

// ================= NAVIGATION LINKS =================

document.addEventListener('click',e=>{
const a=e.target.closest('a[href^="#"]');

document.querySelectorAll('nav details').forEach(d=>{
if(a||!d.contains(e.target))d.open=false;
});

if(!a)return;

e.preventDefault();

const h=a.getAttribute('href');

if(location.hash===h)route();
else location.hash=h;
});

document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.zig').forEach(z=>{
z.style.display=b.textContent=='All'||z.querySelector('p').textContent.includes(b.textContent)?'':'none';
});
});

$('gallery').onclick=e=>{
const p=e.target.closest('.ph');
if(p){
$('lb').style.backgroundImage=p.style.backgroundImage;
$('lb').style.display='block';
}
};

$('lb').onclick=()=>$('lb').style.display='none';

// ================= HERO PHOTO SLIDESHOW =================

(()=>{
const L=[$('hb1'),$('hb2')];
let i=0,top=0;

const set=(el,k)=>el.style.backgroundImage=`url('${clean[k%clean.length]}')`;

set(L[0],0);
L[0].classList.add('on');

if(!still){
setInterval(()=>{
i++;
const n=1-top;

set(L[n],i);
L[n].classList.add('on');
L[top].classList.remove('on');

top=n;
},5000);
}
})();

// ================= CUSTOM CURSOR =================

(()=>{
return; // normal system cursor

const dot=document.createElement('div');
const ring=document.createElement('div');

dot.id='cd';
ring.id='cr';

document.body.append(dot,ring);
document.body.classList.add('cc');

let x=-100,y=-100,rx=x,ry=y;
const hero=$('home');

addEventListener('pointermove',e=>{
x=e.clientX;
y=e.clientY;

dot.style.transform=`translate(${x}px,${y}px)`;

const t=e.target.closest('a,button,summary,.ph,.tiles a,label,input[type=range]');
const f=e.target.closest('input:not([type=range]),textarea,select');

ring.classList.toggle('hot',!!t);
ring.classList.toggle('zoom',!!(e.target.closest('#gallery .ph')));

dot.style.opacity=ring.style.opacity=f?0:1;

if(hero){
const r=hero.getBoundingClientRect();
hero.style.setProperty('--mx',x-r.left+'px');
hero.style.setProperty('--my',y-r.top+'px');
}
});

addEventListener('pointerdown',()=>ring.classList.add('down'));
addEventListener('pointerup',()=>ring.classList.remove('down'));

document.addEventListener('mouseleave',()=>{
dot.style.opacity=ring.style.opacity=0;
});

document.addEventListener('mouseenter',()=>{
dot.style.opacity=ring.style.opacity=1;
});

addEventListener('click',e=>{
const p=document.createElement('i');
p.className='pulse';
p.style.left=e.clientX+'px';
p.style.top=e.clientY+'px';

document.body.append(p);
setTimeout(()=>p.remove(),650);
});

(function loop(){
rx+=(x-rx)*.16;
ry+=(y-ry)*.16;

ring.style.transform=`translate(${rx}px,${ry}px)`;
requestAnimationFrame(loop);
})();
})();

// ================= HEADER SEARCH =================

(()=>{
const q=$('sq');
if(!q)return;

q.addEventListener('keydown',e=>{
if(e.key!=='Enter')return;

const t=q.value.trim().toLowerCase();
if(!t)return;

const hit=all.find(s=>[...s.querySelectorAll('h1,h2,h3,summary')].some(n=>n.textContent.toLowerCase().includes(t)))||
all.find(s=>s.textContent.toLowerCase().includes(t));

if(hit){
location.hash=hit.id;
q.value='';
q.blur();
q.placeholder='Search';
}else{
q.value='';
q.placeholder='No match found';
}
});

const ds=[...document.querySelectorAll('nav.nk details')];

if(matchMedia('(hover:hover)').matches){
ds.forEach(d=>{
d.addEventListener('pointerenter',()=>{
if(innerWidth>900)ds.forEach(o=>o.open=o===d);
});

d.addEventListener('pointerleave',()=>{
if(innerWidth>900)d.open=false;
});
});
}

ds.forEach(d=>d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>d.open=false)));
})();

// ================= HEADER SEARCH RESULTS + CONTACT POPUPS =================

(()=>{
const q=$('sq');
const sr=$('sr');
const pop=$('pop');

if(!q||!pop)return;

const idx=all.filter(s=>s.id).map(s=>({
id:s.id,
t:(s.id=='home'?'Home':(s.querySelector('h2,h1,h3')||{textContent:s.id}).textContent.trim()),
x:s.textContent.toLowerCase()
}));

const find=v=>{
v=v.trim().toLowerCase();
if(!v)return[];

const a=idx.filter(i=>i.t.toLowerCase().includes(v));
const b=idx.filter(i=>!a.includes(i)&&i.x.includes(v));

return a.concat(b).slice(0,6);
};

const show=()=>{
const r=find(q.value);

if(!q.value.trim()){
sr.hidden=true;
return;
}

sr.innerHTML=r.length?
r.map(i=>`<a href="#${i.id}">${i.t}</a>`).join(''):
'<span>No match found</span>';

sr.hidden=false;
};

q.addEventListener('input',show);
q.addEventListener('focus',show);

$('sgo').onclick=()=>{
const r=find(q.value);

if(r.length){
location.hash=r[0].id;
q.value='';
sr.hidden=true;
}else{
q.focus();
show();
}
};

sr.addEventListener('click',e=>{
if(e.target.closest('a')){
q.value='';
sr.hidden=true;
}
});

const I={
bph:{
t:'Call us',
l:['+91 90150 60000','1800 200 6000 (toll free)'],
h:'tel:+919015060000',
b:'Call now',
c:'+91 90150 60000'
},
bml:{
t:'Email us',
l:['info@auditoriumworks.com'],
h:'mailto:info@auditoriumworks.com?subject=Auditorium%20enquiry',
b:'Send email',
c:'info@auditoriumworks.com'
}
};

['bph','bml'].forEach(k=>$(k).onclick=e=>{
e.stopPropagation();

const i=I[k];

if(!pop.hidden&&pop.dataset.k==k){
pop.hidden=true;
return;
}

pop.dataset.k=k;

pop.innerHTML=`<b>${i.t}</b>${i.l.map(x=>`<p>${x}</p>`).join('')}
<div>
<a class="btn" href="${i.h}" target="_top">${i.b}</a>
<button type="button" data-copy="${i.c}">Copy</button>
<a href="#contact">Enquiry form</a>
</div>`;

pop.hidden=false;
});

pop.addEventListener('click',e=>{
e.stopPropagation();

const b=e.target.closest('[data-copy]');

if(b){
const v=b.dataset.copy;
const done=()=>{b.textContent='Copied ✓'};

(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject())
.then(done)
.catch(()=>{
const t=document.createElement('textarea');
t.value=v;
document.body.append(t);
t.select();

try{
document.execCommand('copy');
done();
}catch(_){
b.textContent='Select and copy';
}

t.remove();
});
}

if(e.target.closest('a[href^="#"]'))pop.hidden=true;
});

document.addEventListener('click',e=>{
if(!e.target.closest('.search'))sr.hidden=true;
if(!e.target.closest('#pop'))pop.hidden=true;
});

addEventListener('keydown',e=>{
if(e.key=='Escape'){
pop.hidden=true;
sr.hidden=true;
}
});
})();

// ================= DESCRIBE YOUR THEATRE =================

(()=>{
const opt=(id,n)=>[...$(id).options].find(o=>o.text.toLowerCase()==String(n).toLowerCase());
const NM=id=>[...$(id).options].map(o=>o.text).join(' | ');

const COL={
navy:'#1e3a6e',blue:'#1e3a6e',red:'#7a1f2e',maroon:'#7a1f2e',burgundy:'#7a1f2e',
black:'#2b2b2e',charcoal:'#2b2b2e',grey:'#3a3a40',gray:'#3a3a40',
teal:'#1f6f6a',green:'#2f5d3a',yellow:'#c58b1f',gold:'#c58b1f',
mustard:'#c58b1f',orange:'#d9701f',brown:'#5b3a22',purple:'#5b2a6e'
};

const CUR={
red:'Red',maroon:'Red',burgundy:'Red',navy:'Navy',
blue:'Navy',black:'Black',green:'Green',gold:'Gold',yellow:'Gold'
};

const DEF={
Concert:600,
Theatre:400,
'Lecture hall':150,
Conference:80,
Cinema:250,
Multipurpose:400
};

function rx(t){

t=t.toLowerCase();

const s={};

const n=t.match(/(\d[\d,]*)\s*(?:\+\s*)?(?:seats?|seater|people|persons?|capacity|guests?|students?|audience|pax)/)||
t.match(/(\d[\d,]{1,5})/);

if(n)s.seats=+n[1].replace(/,/g,'');

s.type=/concert|music|orchestra|band/.test(t)?'Concert':
/cinema|movie|film/.test(t)?'Cinema':
/lecture|classroom|college|university|seminar|training/.test(t)?'Lecture hall':
/conference|meeting|board|convention/.test(t)?'Conference':
/theatre|theater|drama|\bplay\b/.test(t)?'Theatre':'Multipurpose';

s.style=/classic/.test(t)?'Classic':
/minimal|simple|clean/.test(t)?'Minimalist':
/deco/.test(t)?'Art Deco':
/heritage|traditional|royal|grand/.test(t)?'Heritage':'Modern';

const a=t.match(/(\w+)\s+(?:colou?red\s+)?(?:seats?|chairs?)/);

if(a&&COL[a[1]])s.seat=COL[a[1]];

const b=t.match(/(\w+)\s+curtains?/);

if(b&&CUR[b[1]])s.curtain=CUR[b[1]];

s.wall=/\boak|light wood/.test(t)?'Oak wood':
/dark (wood|panel)|mahogany/.test(t)?'Dark panelling':
/fabric/.test(t)?'Acoustic fabric':
/plaster|white wall|plain wall/.test(t)?'Light plaster':
/stone|brick/.test(t)?'Stone cladding':
/wood|walnut|timber/.test(t)?'Walnut wood':0;

s.pattern=/diamond/.test(t)?'Diamond panels':
/slat|fluted|vertical/.test(t)?'Vertical slats':
/stripe|diagonal/.test(t)?'Diagonal stripes':0;

s.ceiling=/wood(en)? ceiling/.test(t)?'Wood clad':
/dark ceiling|black ceiling|open grid/.test(t)?'Dark grid':0;

s.stage=/thrust/.test(t)?'Thrust':
/apron/.test(t)?'Apron':
/open stage|platform|podium|talk/.test(t)?'Open platform':
/proscenium|curtain/.test(t)?'Proscenium':0;

s.backdrop=/no screen|without (a )?screen/.test(t)?'None':
/\bled\b|video wall/.test(t)?'LED wall':
/projector|screen|presentation/.test(t)?'Projector screen':0;

s.light=/dramatic|purple|party|club/.test(t)?'Dramatic':
/teal|aqua/.test(t)?'Teal':
/neutral|bright|white light/.test(t)?'Neutral white':
/cool|blue light/.test(t)?'Cool':
/warm|golden|cosy|cozy/.test(t)?'Warm':0;

s.balcony=/balcon|gallery|upper (level|tier)/.test(t);
s.raked=/rake|slope|tiered|stadium/.test(t);

return s;
}

async function ai(t){
try{
const sm=window.claude&&await claude.use('sample');
if(!sm)return null;

const j=await sm.json(`Read this description of a hall or theatre and return ONLY a JSON object with these keys (leave out any key you cannot tell): seats (number), type (${NM('pt')}), style (${NM('ts')}), seat (hex colour of the seats), wall (${NM('tw')}), pattern (${NM('tp')}), ceiling (${NM('tr')}), curtain (${NM('tk')}), stage (${NM('tg')}), floor (${NM('tf')}), backdrop (${NM('tv')}), light (${NM('tl')}), balcony (true/false), raked (true/false). Use exactly the listed option names. Description: """${t}"""`,{cache:false,modelTier:'quick'});

return j&&typeof j=='object'?j:null;

}catch(e){
return null;
}
}

function apply(s,t){

const set=(id,n)=>{
const o=n&&opt(id,n);
if(o)$(id).value=o.value;
};

if(/^#[0-9a-f]{6}$/i.test(s.seat||'')){
$('tc').value=s.seat.toLowerCase();
}

const ty=opt('pt',s.type)?s.type:'Multipurpose';
const small=ty=='Lecture hall'||ty=='Conference'||ty=='Cinema';

if(!s.stage&&small)s.stage='Open platform';
if(!s.backdrop&&small)s.backdrop='Projector screen';

['ts:style','tw:wall','tp:pattern','tr:ceiling','tk:curtain','tg:stage','tf:floor','tv:backdrop','tl:light'].forEach(p=>{
const[a,b]=p.split(':');
set(a,s[b]);
});

const seats=Math.min(5000,Math.max(20,Math.round(+s.seats||DEF[ty])));
const main=Math.round(seats*(s.balcony?.75:1));
const St=ty=='Lecture hall'?4:small?3:8;
const na=main>150?2:1;
const W=Math.max(10,Math.ceil(Math.sqrt(main*1.1)));
const spr=Math.max(1,Math.floor((W-.4-na*1.2)/.5));
const rows=Math.ceil((main+2)/spr);
const L=Math.ceil(rows*.9+4+St+.5);
const mid=(VS[ty][0]+VS[ty][1])/2;

let H=Math.min(15,Math.max(4,Math.round(seats*mid/(L*W)*2)/2));

if(s.balcony)H=Math.max(H,8);

$('pt').value=ty;
$('pc').value=seats;
$('pl').value=L;
$('pw').value=W;
$('ph').value=H;
$('ps').value=St;
$('pa').value=na;
$('pf').value=s.raked||rows>8?1:0;

window.BAL=!!s.balcony;

planner();
theme();

const sum=`${ty}, ${seats} seats${s.balcony?` (about ${PLAN.bal||Math.round(seats*.25)} on a balcony)`:''}. Suggested room: ${L} × ${W} m, ${H} m high, ${$('pf').value=='1'?'raked':'flat'} floor. The main floor fits about ${PLAN.fit} seats.`;

$('imo').innerHTML=`<div class="box">
${$('board').innerHTML}
<p style="padding:0 14px"><b>${sum}</b></p>
<p style="padding:0 14px"><small>A concept drawing from your description, not a final design. Acoustics, sightlines and exits need a site study.</small></p>
<p style="padding:0 14px">
<a class="btn" href="mailto:info@auditoriumworks.com?subject=${encodeURIComponent('Auditorium concept')}&body=${encodeURIComponent('My idea: '+t+'\n\nConcept: '+sum)}">Send this to Auditorium Works</a>
<a href="#planner">Fine-tune size</a> · <a href="#theme">Fine-tune look</a>
</p>
</div>`;

$('imo').scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'});
}

$('imb').onclick=async()=>{
const t=$('imi').value.trim();

if(!t){
$('ims').textContent='Describe your hall first.';
return;
}

$('ims').textContent='Reading your description…';

const a=await ai(t);
const r=rx(t);
const s={...r};

if(a){
for(const k in a){
if(a[k]!==null&&a[k]!==''&&a[k]!==undefined)s[k]=a[k];
}
}

apply(s,t);

$('ims').textContent=a?'Done (understood with AI).':'Done (keyword reading).';
};

$('imx').onclick=e=>{
const b=e.target.closest('button');
if(b){
$('imi').value=b.textContent;
$('imb').click();
}
};

})();

// ================= TOP MENU TITLES =================

(()=>{
const MAP={
'Our work':'#work',
'Services':'#services',
'Plan yours':'#seats'
};

document.querySelectorAll('nav.nk summary').forEach(m=>{
m.addEventListener('click',e=>{
if(innerWidth<=900||!matchMedia('(hover:hover)').matches)return;

e.preventDefault();

const h=MAP[m.textContent.trim()];
if(!h)return;

m.parentElement.open=false;

if(location.hash===h)route();
else location.hash=h;
});
});
})();

// ================= GSAP ANIMATIONS =================

// FIX: Check both GSAP and ScrollTrigger before registering the plugin.

(()=>{
if(!window.gsap||!window.ScrollTrigger||still)return;

gsap.registerPlugin(window.ScrollTrigger);

gsap.timeline({defaults:{ease:'power3.out'}})
.from('nav.nk',{y:-24,opacity:0,duration:.6,clearProps:'transform'})
.from('.promo>*',{y:-16,opacity:0,stagger:.1,duration:.5},'-.3')
.from('.hero h1',{y:50,opacity:0,duration:.9},'-.2')
.from('.hero > :not(h1)',{y:24,opacity:0,stagger:.12,duration:.6},'-.5')
.from('.loop',{y:40,opacity:0,duration:.7},'-.4');

gsap.to('.herobg',{
yPercent:10,
ease:'none',
scrollTrigger:{
trigger:'#home',
start:'top top',
end:'+=800',
scrub:true
}
});

let RT=[];

window.reveal=()=>{
RT.forEach(k=>k.kill());
RT=[];

const T=[...document.querySelectorAll('h2,.steps li,.zig')]
.filter(e=>e.offsetParent!==null&&!e.closest('#chat'));

if(!T.length)return;

gsap.set(T,{opacity:0,y:36});

RT=ScrollTrigger.batch(T,{
start:'top 92%',
onEnter:b=>gsap.to(b,{
opacity:1,
y:0,
duration:.7,
stagger:.08,
ease:'power3.out',
overwrite:true
}),
onEnterBack:b=>gsap.to(b,{
opacity:1,
y:0,
duration:.5,
overwrite:true
})
});

setTimeout(()=>{
ScrollTrigger.refresh();

T.forEach(e=>{
if(e.getBoundingClientRect().top<innerHeight&&+gsap.getProperty(e,'opacity')<1){
gsap.to(e,{opacity:1,y:0,duration:.4});
}
});
},1200);
};

reveal();

})();

// ================= MOBILE MENU =================

// FIX: Check that all required navigation elements exist.

(()=>{
const nav=document.querySelector('nav.nk');
const b=$('burger');

if(!nav||!b)return;

const links=nav.querySelector('.links');
const search=nav.querySelector('.search');
const tools=nav.querySelector('.tools');

if(!links||!search||!tools)return;

const mq=matchMedia('(max-width:900px)');

const set=o=>{
nav.classList.toggle('open',o);
b.textContent=o?'✕':'☰';
b.setAttribute('aria-expanded',o);

if(o&&window.gsap&&!still){
gsap.fromTo(links.children,
{x:30,opacity:0},
{x:0,opacity:1,stagger:.05,duration:.35,delay:.1,overwrite:true}
);
}
};

const place=()=>{
if(mq.matches){
links.prepend(search);
}else{
tools.prepend(search);
set(false);
}
};

mq.addEventListener('change',place);
place();

b.onclick=()=>set(!nav.classList.contains('open'));

links.addEventListener('click',e=>{
if(e.target.closest('a'))set(false);
});

addEventListener('hashchange',()=>set(false));

addEventListener('keydown',e=>{
if(e.key=='Escape')set(false);
});

})();

// ================= LOGO FLOAT ANIMATION =================

(()=>{
const art=document.querySelector('.intro-art');
const l=document.querySelector('.logo3d');
const f=document.querySelector('.floor');
const t=document.getElementById('turb');

if(!art||!window.gsap||still)return;

const wave=(p,v,d,e='sine.inOut')=>gsap.to(l,{
...v,
duration:d,
yoyo:true,
repeat:-1,
ease:e
});

wave(0,{y:-18},2.4);
wave(0,{x:10},3.7);
wave(0,{rotationZ:2.5},3.1);
wave(0,{rotationY:8},4.3);

gsap.to(f,{
scaleX:.8,
opacity:.6,
duration:2.4,
yoyo:true,
repeat:-1,
ease:'sine.inOut'
});

wave(0,{skewX:2},3.4);

art.addEventListener('pointermove',e=>{
const r=art.getBoundingClientRect();
const y=(e.clientY-r.top)/r.height-.5;

gsap.to(l,{
rotationX:-y*24,
duration:.5,
overwrite:'auto'
});
});

art.addEventListener('pointerleave',()=>{
gsap.to(l,{
rotationX:0,
duration:.6,
overwrite:'auto'
});
});

})();

// ================= SERVICES IMAGES =================

(()=>{
const P={
w:'./hall-wood-logo.jpg',
n:'./hall-navy.jpg',
c:'./hall-curved.jpg'
};

const S=[
['w','cover','50% 50%'],
['w','280%','2% 58%'],
['w','270%','50% 36%'],
['n','175%','50% 100%'],
['c','175%','45% 6%'],
['c','125%','50% 92%']
];

const put=(box,[k,sz,pos])=>{
if(!box||box.querySelector('.simg'))return;

const d=document.createElement('div');
d.className='simg';
d.setAttribute('role','img');
d.style.cssText=`background:url('${P[k]}') ${pos}/${sz} no-repeat`;

box.prepend(d);
};

document.querySelectorAll('#srv .box').forEach((b,i)=>put(b,S[i]||S[0]));

[
['stage-lights',['w','240%','50% 6%']],
['stage-curtains',['n','230%','50% 28%']],
['acoustic-panels',['w','300%','97% 58%']]
].forEach(([id,s])=>{
const h=document.getElementById(id);
if(h)put(h.closest('.box'),s);
});

})();
