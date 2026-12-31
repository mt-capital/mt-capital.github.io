/* New Year snow for aqaratkemet.com - stops by itself after 2027-01-01 23:59 Cairo */
(function(){
var END=Date.parse('2027-01-01T23:59:00+02:00');
if(!(Date.now()<END))return;
try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return}catch(e){}
function start(){
var c=document.createElement('canvas');c.id='mtSnow';c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;';
document.body.appendChild(c);
var x=c.getContext('2d'),W=0,H=0,R=Math.min(window.devicePixelRatio||1,1.5),F=[],raf=0,last=0,chk=0;
function size(){W=innerWidth;H=innerHeight;c.width=Math.round(W*R);c.height=Math.round(H*R);x.setTransform(R,0,0,R,0,0)}
function mk(top){return{x:Math.random()*W,y:top?-10:Math.random()*H,r:1+Math.random()*2.2,s:.35+Math.random()*.8,w:Math.random()*6.28,d:.2+Math.random()*.5}}
size();var n=W<600?22:45;for(var i=0;i<n;i++)F.push(mk(false));
function stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);document.removeEventListener('visibilitychange',vis);if(c.parentNode)c.parentNode.removeChild(c)}
function vis(){if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){last=0;raf=requestAnimationFrame(tick)}}
function tick(t){
if(t-chk>1000){chk=t;if(Date.now()>=END){stop();return}}
var dt=last?Math.min((t-last)/16.7,3):1;last=t;
x.clearRect(0,0,W,H);
var dk=document.documentElement.classList.contains('dk');
x.fillStyle='rgba(255,255,255,.9)';x.strokeStyle=dk?'rgba(255,255,255,0)':'rgba(120,150,190,.55)';x.lineWidth=.8;
for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.s*dt;f.w+=.02*dt;f.x+=Math.sin(f.w)*f.d*dt;
if(f.y>H+10){F[i]=mk(true);continue}if(f.x>W+10)f.x=-10;else if(f.x<-10)f.x=W+10;
x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill();if(!dk)x.stroke()}
raf=requestAnimationFrame(tick)}
addEventListener('resize',size);document.addEventListener('visibilitychange',vis);
raf=requestAnimationFrame(tick)}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
