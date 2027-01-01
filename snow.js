/* New Year: snowflakes, soft fireworks + Santa bot icon on aqaratkemet.com - both stop by themselves after 2027-01-01 23:59 Cairo */
(function(){
var END=Date.parse('2027-01-01T23:59:00+02:00');
if(!(Date.now()<END))return;
var SANTA='<svg viewBox="0 0 120 130" aria-hidden="true">'+
'<path d="M14 130c2-30 20-44 46-44s44 14 46 44z" fill="#d6332f"/>'+
'<path d="M30 96q30 14 60 0l4 8q-34 16-68 0z" fill="#fff"/><rect x="55" y="100" width="10" height="30" fill="#fff"/>'+
'<path d="M38 46Q42 14 68 12q26 1 32 30l-10 4q-4-14-14-18 4 8 4 18z" fill="#d6332f"/><path d="M76 28q4 8 4 18h-6q0-10-4-16z" fill="#b52a27"/>'+
'<ellipse cx="60" cy="59" rx="20" ry="21" fill="#f6c9a6"/>'+
'<path d="M39 60c-5 24 5 44 21 46 16-2 26-22 21-46-5 10-13 15-21 15s-16-5-21-15z" fill="#fff" stroke="#e1e5ee" stroke-width="1.2"/>'+
'<path d="M60 70c-6-5-15-4-18 2 7 3 13 2 18-2zm0 0c6-5 15-4 18 2-7 3-13 2-18-2z" fill="#fff" stroke="#d9dee9" stroke-width="1"/>'+
'<circle cx="60" cy="65" r="4.2" fill="#f0a08a"/>'+
'<path d="M47 57q3.5-3.5 7 0M66 57q3.5-3.5 7 0" stroke="#2b1d16" stroke-width="2" fill="none" stroke-linecap="round"/>'+
'<path d="M46 51q4-3 9-1.5M65 49.5q5-1.5 9 1.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'+
'<circle cx="45" cy="63" r="3.6" fill="#f49b8c" opacity=".55"/><circle cx="75" cy="63" r="3.6" fill="#f49b8c" opacity=".55"/>'+
'<rect x="34" y="38" width="52" height="12" rx="6" fill="#fff" stroke="#e1e5ee" stroke-width="1"/><circle cx="97" cy="45" r="7.5" fill="#fff" stroke="#e1e5ee" stroke-width="1"/>'+
'<path d="M35 54c0-27 11-41 25-41s25 14 25 41" stroke="#1d2340" stroke-width="3.2" fill="none"/>'+
'<rect x="29" y="50" width="9" height="15" rx="4.5" fill="#1d2340"/>'+
'<circle cx="86" cy="58" r="8.5" fill="#7fe7ff" opacity=".22"/><rect x="81" y="50" width="10" height="16" rx="5" fill="#1d2340" stroke="#c99a2e" stroke-width="1.2"/><circle cx="86" cy="58" r="2.4" fill="#7fe7ff"/>'+
'<path d="M84 65c0 8-6 11-14 11" stroke="#1d2340" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="69" cy="76" r="3" fill="#ef5e4e"/><circle cx="69" cy="76" r="1.2" fill="#ffd9d2"/>'+
'<rect x="74" y="108" width="18" height="11" rx="3" fill="#c99a2e"/><text x="83" y="116.5" font-size="7.5" font-weight="800" text-anchor="middle" fill="#1d2340" font-family="Arial">AI</text>'+
'</svg>';
var saved=[];
function santa(){var els=document.querySelectorAll('.cbB > svg, .cbH .av > svg'),n=0;
for(var i=0;i<els.length;i++){var e=els[i];if(e.getAttribute('data-ny'))continue;var w=document.createElement('span');w.innerHTML=SANTA;var s=w.firstChild;s.setAttribute('data-ny','1');saved.push([s,e]);e.parentNode.replaceChild(s,e);n++}return n}
function unsanta(){for(var i=0;i<saved.length;i++){var s=saved[i][0],o=saved[i][1];if(s.parentNode)s.parentNode.replaceChild(o,s)}saved=[]}
var tries=0,iv=setInterval(function(){santa();if(++tries>20||document.querySelector('.cbH .av > svg[data-ny]'))clearInterval(iv)},700);
var reduce=false;try{reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
function sprite(r,dark){var p=Math.ceil(r*1.3),S=document.createElement('canvas'),k=Math.min(window.devicePixelRatio||1,2);S.width=S.height=Math.ceil(p*2*k);var g=S.getContext('2d');g.scale(k,k);g.translate(p,p);g.lineCap='round';
function arms(){g.beginPath();for(var a=0;a<6;a++){g.save();g.rotate(a*Math.PI/3);g.moveTo(0,0);g.lineTo(0,-r);
[[.45,.28],[.72,.22]].forEach(function(b){var y=-r*b[0],L=r*b[1];g.moveTo(0,y);g.lineTo(-L*.75,y-L*.75);g.moveTo(0,y);g.lineTo(L*.75,y-L*.75)});g.restore()}g.stroke();
g.beginPath();for(var a=0;a<6;a++){var t=a*Math.PI/3;g[a?'lineTo':'moveTo'](Math.sin(t)*r*.16,-Math.cos(t)*r*.16)}g.closePath();g.fill()}
var lw=Math.max(1,r/6.5);
if(!dark){g.strokeStyle=g.fillStyle='rgba(95,130,180,.55)';g.lineWidth=lw+1.6;arms()}
else{g.shadowColor='rgba(200,225,255,.9)';g.shadowBlur=r/2.5}
g.strokeStyle=g.fillStyle='#fff';g.lineWidth=lw;arms();return{c:S,h:p}}
function start(){
if(reduce)return;
var c=document.createElement('canvas');c.id='mtSnow';c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;';
document.body.appendChild(c);
var x=c.getContext('2d'),W=0,H=0,R=Math.min(window.devicePixelRatio||1,1.5),F=[],raf=0,last=0,chk=0,SP={};
var SIZES=[4,5.5,7,9,12,16];
var RK=[],PT=[],Q=[],nextShow=-1,CD=['#f6dfa6','#f5c0cb','#bcd8f2','#bfe8d3','#d6c9f2'],CL=['#c9a14a','#d98a9b','#7fa7d1','#6fbf9a','#a08fd0'];
function launch(){RK.push({x:W*(.18+Math.random()*.64),y:H+6,vy:-(H*.0105+Math.random()*H*.003),ty:H*(.16+Math.random()*.26),ci:Math.floor(Math.random()*5)})}
function boom(r){var m=W<600?26:40,sp=1.6+Math.random()*1.1;for(var j=0;j<m;j++){var an=j/m*6.283+Math.random()*.2,v=sp*(.55+Math.random()*.45);PT.push({x:r.x,y:r.y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:1,dl:.0055+Math.random()*.003,ci:(Math.random()<.8?r.ci:Math.floor(Math.random()*5))})}}
function fw(t,dt,dk){if(nextShow<0)nextShow=t+4000;if(t>=nextShow){for(var q=0;q<5;q++)Q.push(t+q*(700+Math.random()*500));nextShow=t+180000}
while(Q.length&&t>=Q[0]){Q.shift();launch()}if(!RK.length&&!PT.length)return;var C=dk?CD:CL;x.setTransform(R,0,0,R,0,0);
for(var i=RK.length-1;i>=0;i--){var r=RK[i];r.y+=r.vy*dt;r.vy*=Math.pow(.985,dt);if(r.y<=r.ty||r.vy>-1.2){boom(r);RK.splice(i,1);continue}
x.globalAlpha=.75;x.fillStyle=C[r.ci];x.beginPath();x.arc(r.x,r.y,1.6,0,6.283);x.fill();x.globalAlpha=.25;x.fillRect(r.x-.6,r.y,1.2,14)}
for(var i=PT.length-1;i>=0;i--){var p=PT[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.02*dt;p.vx*=Math.pow(.982,dt);p.vy*=Math.pow(.99,dt);p.l-=p.dl*dt;if(p.l<=0){PT.splice(i,1);continue}
x.globalAlpha=Math.min(1,p.l*1.3)*.8;x.fillStyle=C[p.ci];x.beginPath();x.arc(p.x,p.y,p.l>.5?2.2:1.7,0,6.283);x.fill()}x.globalAlpha=1}
function spr(i,dk){var key=i+(dk?'d':'l');return SP[key]||(SP[key]=sprite(SIZES[i],dk))}
function size(){W=innerWidth;H=innerHeight;c.width=Math.round(W*R);c.height=Math.round(H*R);x.setTransform(R,0,0,R,0,0)}
function mk(top){var big=Math.random()<.12,i=big?(4+(Math.random()<.5?1:0)):Math.floor(Math.random()*4),r=SIZES[i];
return{i:i,x:Math.random()*W,y:top?-30:Math.random()*H,s:.3+r*.06+Math.random()*.4,w:Math.random()*6.28,d:.25+Math.random()*.6,a:Math.random()*6.28,va:(Math.random()-.5)*.03,o:big?.45+Math.random()*.25:.55+Math.random()*.45}}
size();var n=W<600?18:36;for(var i=0;i<n;i++)F.push(mk(false));
function stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);document.removeEventListener('visibilitychange',vis);if(c.parentNode)c.parentNode.removeChild(c)}
function vis(){if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){last=0;Q=[];raf=requestAnimationFrame(tick)}}
function tick(t){
if(t-chk>1000){chk=t;if(Date.now()>=END){stop();unsanta();clearInterval(iv);return}}
var dt=last?Math.min((t-last)/16.7,3):1;last=t;
x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,W,H);
var dk=document.documentElement.classList.contains('dk');
for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.s*dt;f.w+=.015*dt;f.x+=Math.sin(f.w)*f.d*dt;f.a+=f.va*dt;
if(f.y>H+30){F[i]=mk(true);continue}if(f.x>W+30)f.x=-30;else if(f.x<-30)f.x=W+30;
var s=spr(f.i,dk),cs=Math.cos(f.a),sn=Math.sin(f.a);x.globalAlpha=f.o;x.setTransform(R*cs,R*sn,-R*sn,R*cs,R*f.x,R*f.y);x.drawImage(s.c,-s.h,-s.h,s.h*2,s.h*2)}
x.globalAlpha=1;fw(t,dt,dk);raf=requestAnimationFrame(tick)}
addEventListener('resize',size);document.addEventListener('visibilitychange',vis);
raf=requestAnimationFrame(tick)}
if(reduce){setTimeout(function(){unsanta()},END-Date.now())}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
