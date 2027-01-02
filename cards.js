// Draws Perpend's shareable pictures. Change the words here and every picture follows.
import{THEME,NAME,MOTTO}from'./config.js';
import{easter}from'./season.js';
const SERIF='"Source Serif 4",Georgia,serif',SANS='Montserrat,Arial,sans-serif',W=1200,H=1500,PH=1340;
// Day of the month -> picture, and the side on which the words stand
export const DAYS=['man','purple','cars','lift','church3','robe','gown','pattern','chair','laugh','trio','stole','blue','hands','white','write','podium','wave','plaid','altar','reading','press2','wall','car','tent','chin','desk','press','cap','stage','pulpit'];
const LEFT=new Set(['robe','plaid','wall','xmas']);
// Special days use a picture that suits them; every other day follows the date
const SPECIAL={'-46':'altar','-2':'altar','0':'lift'};
export const plateFor=d=>d.getMonth()===11&&d.getDate()===25?'xmas':SPECIAL[Math.round((d-easter(d.getFullYear()))/864e5)]||DAYS[d.getDate()-1];
const pics={};
const load=s=>pics[s]||(pics[s]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=e=>{delete pics[s];no(e)};i.src=s}));
function wrap(x,t,w){const out=[];for(const p of String(t).split('\n')){let l='';for(const k of p.split(/ +|(?<=[\u3000-\u9fff\uff00-\uffef])/)){const n=l?l+(/[\u3000-\u9fff\uff00-\uffef]$/.test(l)?'':' ')+k:k;if(l&&x.measureText(n).width>w){out.push(l);l=k}else l=n}out.push(l)}return out}
// Same number of lines, but as even in length as possible
function even(x,t,w){const n=wrap(x,t,w).length;let lo=w*.55,hi=w;while(hi-lo>6){const m=(lo+hi)/2;wrap(x,t,m).length>n||wrap(x,t,m).some(l=>x.measureText(l).width>m)?lo=m:hi=m}return wrap(x,t,hi)}
function fit(x,t,font,w,h,max,min,lh){for(let s=max;;s-=2){x.font=font(s);const L=even(x,t,w);if(s<=min||(L.length*s*lh<=h&&L.every(l=>x.measureText(l).width<=w)))return{s,L}}}
const one=(x,t,font,w,max)=>{let s=max;do x.font=font(s);while(x.measureText(t).width>w&&--s>12);return s};
async function base(txt='A'){
  await Promise.all(['800 90px Swash',`800 40px ${SERIF}`,`italic 700 40px ${SERIF}`,`800 40px ${SANS}`,`600 40px ${SANS}`].map(f=>document.fonts.load(f,txt).catch(()=>{})));
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.textAlign='center';return[c,x]}
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
function pill(x,t,cx,y,bg){if(!t)return;x.font=`700 27px ${SANS}`;const w=x.measureText(t).width+56;x.fillStyle=bg;x.beginPath();x.roundRect(cx-w/2,y,w,52,26);x.fill();x.strokeStyle='#ffd34d';x.lineWidth=3;x.stroke();x.fillStyle='#fff';x.fillText(t,cx,y+36)}
function band(x,t,y){const g=x.createLinearGradient(40,0,W-40,0);[[0,'#ffd34d00'],[.2,'#ffd34d'],[.5,'#fff6cf'],[.8,'#ffd34d'],[1,'#ffd34d00']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(40,y,W-80,5);x.fillRect(40,y+98,W-80,5);
  const s=one(x,t,s=>`800 ${s}px ${SERIF}`,W-130,60),q=x.createLinearGradient(0,y+20,0,y+85);q.addColorStop(0,'#fff6b8');q.addColorStop(1,'#ffc928');x.fillStyle=q;x.fillText(t,W/2,y+51+s*.34)}
async function strip(x,url,s){x.fillStyle='#fff';x.fillRect(0,PH,W,H-PH);x.fillStyle=s.ink;x.fillRect(0,PH,W,6);
  const i=await load('logo.png'),h=138,w=h*i.width/i.height;x.drawImage(i,34,PH+14,w,h);const l=34+w+44;x.textAlign='left';x.fillStyle='#17101f';
  x.font=`700 38px ${SERIF}`;wrap(x,MOTTO,W-60-l).forEach((t,i)=>x.fillText(t,l,PH+55+i*42));x.fillStyle=s.ink;x.font=`700 31px ${SANS}`;x.fillText(url,l,PH+139);x.textAlign='center'}
const themeLine=d=>THEME[d.getFullYear()]?`${d.getFullYear()} THEME: ${THEME[d.getFullYear()].toUpperCase()}`:MOTTO.toUpperCase();
// Picture, panel, name, yearly theme and the white strip: shared by the declaration and the prayers
async function frame(x,plate,left,s,{head,date,day,url}){
  x.drawImage(await load(`${plate}.jpg`),0,0,W,PH);
  let g=x.createLinearGradient(0,900,0,1135);g.addColorStop(0,rgba(s.dk,0));g.addColorStop(1,s.dk);x.fillStyle=g;x.fillRect(0,900,W,PH-900);
  const px=left?32:632,cx=px+268;x.save();x.shadowColor='rgba(255,255,255,.75)';x.shadowBlur=32;x.fillStyle='#fffefb';x.beginPath();x.roundRect(px,72,536,1028,46);x.fill();x.restore();
  pill(x,date,cx,46,s.ink);x.fillStyle=s.ink;const[a,b]=head,hs=Math.min(one(x,b,s=>`800 ${s}px Swash`,478,96),one(x,a,s=>`800 ${s}px Swash`,478,96));x.font=`800 ${hs}px Swash`;
  x.fillText(a,cx,178);x.fillText(b,cx,178+hs*.86);const top=178+hs*.86+26;x.fillRect(cx-200,top,400,5);
  x.fillStyle='#fff';one(x,NAME,s=>`700 ${s}px ${SERIF}`,560,36);x.fillText(NAME,left?884:316,1166);band(x,themeLine(day),1208);await strip(x,url,s);return{cx,top:top+5}}
export async function declarationCard({text,ref,url,date,day,season}){
  const[c,x]=await base(),k=plateFor(day),{cx,top}=await frame(x,k,LEFT.has(k),season,{head:['Daily','Declaration'],date,day,url});
  const bot=996,f=fit(x,text,s=>`800 ${s}px ${SERIF}`,476,bot-top-56-76,74,34,1.2),h=f.L.length*f.s*1.2+76;x.fillStyle='#14110f';x.font=`800 ${f.s}px ${SERIF}`;
  f.L.forEach((l,i)=>x.fillText(l,cx,top+(bot-top-h)/2+f.s*.92+i*f.s*1.2));
  x.fillStyle=season.ink;x.font=`800 64px ${SERIF}`;x.fillText('Amen!',cx,top+(bot-top-h)/2+h-10);
  x.fillRect(cx-200,bot,400,5);x.fillStyle='#14110f';x.font=`italic 700 46px ${SERIF}`;x.fillText(ref,cx,1060);return c}
export async function prayersCard({theme,prayers,url,date,day,season}){
  const[c,x]=await base(),{cx,top}=await frame(x,'pray'+day.getDay(),true,season,{head:['Daily','Prayers'],date,day,url});
  const t=fit(x,theme,s=>`italic 700 ${s}px ${SERIF}`,470,96,42,26,1.12);x.fillStyle=season.ink;x.font=`italic 700 ${t.s}px ${SERIF}`;t.L.forEach((l,i)=>x.fillText(l,cx,top+22+t.s*.9+i*t.s*1.12));
  const y0=top+34+t.L.length*t.s*1.12,y1=1026,lh=1.2,L=prayers.map(p=>p.split(' — '));let s=50,R,h;
  do{s--;x.font=`700 ${s}px ${SERIF}`;R=L.map(([a,b])=>[even(x,a,470),b]);h=R.reduce((q,[l])=>q+l.length*s*lh+s*1.15,0)+(R.length-1)*s*.7}while(h>y1-y0-20&&s>20);
  let y=y0+(y1-y0-h)/2;for(const[l,b]of R){x.fillStyle='#14110f';x.font=`700 ${s}px ${SERIF}`;l.forEach(q=>{x.fillText(q,cx,y+s*.9);y+=s*lh});x.fillStyle=season.ink;x.font=`italic 700 ${s*.86}px ${SERIF}`;x.fillText(b,cx,y+s*.86);y+=s*1.85}
  x.fillStyle=season.ink;x.fillRect(cx-200,y1+4,400,4);x.fillStyle='#14110f';x.font=`800 36px ${SERIF}`;x.fillText('In Jesus’ name, Amen.',cx,1074);return c}
// The Weekly Digest: his smiling portrait beside the week's question
export async function digestCard({q,topic,url,week,colour:[BG,FG],head='Weekly Digest',lead='On',small=topic.toLowerCase(),sponsor=''}){
  const [c,x]=await base(),f=s=>`${s}px Title`;await document.fonts.load('40px Title');await document.fonts.load('600 40px Archivo');x.wordSpacing='7px';x.fillStyle=BG;x.fillRect(0,0,W,PH);
  x.textAlign='left';x.fillStyle=FG;x.font=f(64);x.fillText(head,60,112);x.font='600 32px Archivo';x.textAlign='right';x.fillText(week,W-60,108);x.fillRect(60,142,W-120,5);
  const i=await load('portrait.webp'),h=715,w=h*i.width/i.height;x.drawImage(i,W-w+6,PH-h,w,h);
  if(sponsor){const u='This week is sponsored by '+sponsor;one(x,u,s=>`600 ${s}px Archivo`,1080,36);x.textAlign='left';x.fillText(u,60,198)}
  const o=sponsor?44:0,t=fit(x,q,f,1080,400-o,112,60,1.04);x.textAlign='left';x.font=f(t.s);t.L.forEach((l,k)=>x.fillText(l,60,190+o+t.s*.9+k*t.s*1.04));
  x.font='600 34px Archivo';if(small){x.fillText(lead,62,PH-330);x.font=f(one(x,small,f,440,58));x.fillText(small,60,PH-270)}
  x.fillStyle=FG;x.beginPath();x.roundRect(60,PH-220,360,92,8);x.fill();x.fillStyle=BG;x.font=f(58);x.textAlign='center';x.fillText('Perpend',240,PH-154);x.fillStyle=FG;x.font='600 34px Archivo';x.textAlign='left';x.fillText('Think it through.',62,PH-72);
  x.wordSpacing='0px';await strip(x,url,{ink:FG==='#ffffff'?BG:'#121013'});return c}
export async function wordCard({label,text,ref='',foot,url,date,day=new Date(),season}){
  const[c,x]=await base('A'+label+text+ref+(foot||''));x.fillStyle=season.dk;x.fillRect(0,0,W,PH);const g=x.createRadialGradient(600,0,40,600,0,1100);g.addColorStop(0,season.ink);g.addColorStop(1,rgba(season.ink,0));x.fillStyle=g;x.fillRect(0,0,W,PH);
  pill(x,date,600,44,season.dk);x.fillStyle='#ffe08a';const latin=/^[A-Za-z ]+$/.test(label),lf=s=>latin?`800 ${s}px Swash`:`800 ${s}px ${SERIF}`;one(x,label,lf,1000,104);x.fillText(label,600,222);x.fillRect(440,258,320,4);
  const bot=foot?860:1010,f=fit(x,text,s=>`700 ${s}px ${SERIF}`,1010,bot-310,84,32,1.22),h=f.L.length*f.s*1.22;x.fillStyle='#fff';x.font=`700 ${f.s}px ${SERIF}`;f.L.forEach((l,i)=>x.fillText(l,600,286+(bot-300-h)/2+f.s+i*f.s*1.22));
  x.fillStyle='#ffe08a';one(x,ref,s=>`italic 700 ${s}px ${SERIF}`,1000,48);x.fillText(ref,600,bot+44);
  if(foot){const q=fit(x,foot,s=>`600 ${s}px ${SANS}`,940,176,42,27,1.32);x.fillStyle='#fff';x.font=`600 ${q.s}px ${SANS}`;q.L.forEach((l,i)=>x.fillText(l,600,bot+124+i*q.s*1.32))}
  x.fillStyle='#fff';one(x,NAME,s=>`700 ${s}px ${SERIF}`,900,36);x.fillText(NAME,600,1178);band(x,themeLine(day),1208);await strip(x,url,season);return c}
