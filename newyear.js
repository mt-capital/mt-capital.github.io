/* احتفال رأس السنة 2027 (التلج في snow.js): عداد + صواريخ + بابا نويل. بيختفي لوحده بعد يوم 1 يناير (توقيت القاهرة). للمعاينة: ?ny=boom */
(function(){
var MID=Date.parse('2027-01-01T00:00:00+02:00'),BOOM=MID+15*60e3,END=Date.parse('2027-01-02T00:00:00+02:00');
var pv=/[?&]ny=(boom|count)/.exec(location.search),off=pv?(pv[1]==='boom'?MID+1000:MID-10000)-Date.now():0;
function now(){return Date.now()+off}
if(now()>=END)return;
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var SANTA='<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M12 130c2-30 20-44 48-44s46 14 48 44z" fill="#d3262f"/><path d="M53 92h14v38H53z" fill="#fff"/><path d="M16 118h88v9H16z" fill="#232323"/><rect x="50" y="115" width="20" height="15" rx="3" fill="none" stroke="#f0c04a" stroke-width="4"/><ellipse cx="60" cy="56" rx="25" ry="26" fill="#f6c9a6"/><path d="M32 54c-6 34 10 54 28 54s34-20 28-54c-4 10-9 14-15 14-5 0-8-3-13-3s-8 3-13 3c-6 0-11-4-15-14z" fill="#fff" stroke="#dfe4ef"/><path d="M60 69c-5-6-15-5-18 3 7 4 14 3 18-1 4 4 11 5 18 1-3-8-13-9-18-3z" fill="#fff" stroke="#d3d9e6"/><path d="M53 77q7 7 14 0z" fill="#c8434a"/><circle cx="60" cy="63" r="4.6" fill="#ee8f7e"/><circle cx="43" cy="62" r="4.5" fill="#f28d80" opacity=".5"/><circle cx="77" cy="62" r="4.5" fill="#f28d80" opacity=".5"/><ellipse cx="50" cy="53" rx="2.8" ry="3.4" fill="#2b1d16"/><ellipse cx="70" cy="53" rx="2.8" ry="3.4" fill="#2b1d16"/><path d="M44 46q6-4 11 0M65 46q6-4 11 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M34 38C38 12 66 2 88 16c10 7 14 20 13 32-6-10-11-14-17-14l2 6z" fill="#d3262f"/><rect x="29" y="33" width="62" height="12" rx="6" fill="#fff" stroke="#dfe4ef"/><circle cx="101" cy="50" r="7.5" fill="#fff" stroke="#dfe4ef"/></svg>';
var st=document.createElement('style');st.textContent='#nyC{position:fixed;inset:0;width:100%;height:100%;z-index:29;pointer-events:none}#nyT{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:30;pointer-events:none;direction:rtl;text-align:center;background:linear-gradient(135deg,#a3151f,#d3262f);color:#fff;border:2px solid #f3d27a;border-radius:18px;padding:6px 18px;font:700 13px/1.4 Cairo,sans-serif;box-shadow:0 8px 22px #0004;white-space:nowrap}#nyT b{display:block;direction:ltr;font:800 22px/1.25 Cairo,sans-serif;font-variant-numeric:tabular-nums;color:#ffe9a8}#nyT.hp{font-size:16px;padding:10px 20px}@media(max-width:600px){#nyT{bottom:66px;padding:4px 14px;font-size:12px}#nyT b{font-size:18px}#nyT.hp{bottom:112px}}@media print{#nyC,#nyT{display:none}}';
document.head.appendChild(st);
var T=document.createElement('div');T.id='nyT';T.className='notranslate';T.setAttribute('role','timer');document.body.appendChild(T);
function p(n){return(n<10?'0':'')+n}
function tick(){var t=now(),l=Math.ceil((MID-t)/1000);
 if(l>0){T.innerHTML='🎄 فاضل على 2027<b>'+p(Math.floor(l/3600))+':'+p(Math.floor(l/60)%60)+':'+p(l%60)+'</b>'}
 else if(t<BOOM){if(!T.classList.contains('hp')){T.classList.add('hp');T.textContent='🎆 كل سنة وأنتم طيبين.. 2027'}}
 else T.style.display='none';
 if(t<END)swap(true);
 if(t>=END){clearInterval(iv);T.remove();if(C)C.remove();C=null;swap(false)}}
var saved=[];
function swap(on){if(on){document.querySelectorAll('.cbB>svg,.cbH .av>svg').forEach(function(s){if(s.hasAttribute('data-ny'))return;var d=document.createElement('div');d.innerHTML=SANTA;var n=d.firstChild;n.setAttribute('data-ny','1');saved.push([n,s]);s.replaceWith(n)})}else saved.forEach(function(x){x[0].replaceWith(x[1])})}
var C=null,iv=setInterval(tick,250);
if(!calm){C=document.createElement('canvas');C.id='nyC';C.setAttribute('aria-hidden','true');document.body.appendChild(C);var g=C.getContext('2d'),W,H,S=[],R=[],P=[],nx=0,last=0;
 var size=function(){var r=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;C.width=W*r;C.height=H*r;g.setTransform(r,0,0,r,0,0);var n=0;S=[];for(var i=0;i<n;i++)S.push({x:Math.random()*W,y:Math.random()*H,r:1.6+Math.random()*2.6,v:18+Math.random()*30,a:Math.random()*6.3})};
 size();addEventListener('resize',function(){if(innerWidth!==W||Math.abs(innerHeight-H)>120)size()});
 var COL=['#ff3b4e','#ffb400','#17a8ff','#1fc46a','#b44dff','#ff5fb0'];
 var burst=function(x,y){var c=COL[Math.random()*COL.length|0],c2=COL[Math.random()*COL.length|0],n=W<600?46:70;for(var i=0;i<n;i++){var a=i/n*6.283,v=(i%2?170:105)*(.85+Math.random()*.3);P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1.7,c:i%2?c:c2})}};
 var frame=function(ts){if(!C)return;requestAnimationFrame(frame);if(ts-last<30)return;var d=Math.min((ts-last)/1000,.06);last=ts;var t=now();g.clearRect(0,0,W,H);
  g.fillStyle='#fff';g.strokeStyle='rgba(110,150,205,.55)';g.lineWidth=1;
  S.forEach(function(f){f.y+=f.v*d;f.a+=d;f.x+=Math.sin(f.a)*9*d;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}g.beginPath();g.arc(f.x,f.y,f.r,0,6.3);g.fill();g.stroke()});
  if(t>=MID&&t<BOOM&&t>nx){nx=t+500+Math.random()*900;R.push({x:W*(.12+Math.random()*.76),y:H,ty:H*(.12+Math.random()*.35),v:H*.75,c:COL[Math.random()*COL.length|0]})}
  g.lineCap='round';
  R=R.filter(function(r){r.y-=r.v*d;g.strokeStyle=r.c;g.lineWidth=3;g.beginPath();g.moveTo(r.x,r.y);g.lineTo(r.x,r.y+22);g.stroke();if(r.y<=r.ty){burst(r.x,r.y);return false}return true});
  P=P.filter(function(q){q.l-=d;if(q.l<=0)return false;q.vx*=.965;q.vy=q.vy*.965+55*d;q.x+=q.vx*d;q.y+=q.vy*d;g.globalAlpha=Math.min(1,q.l);g.strokeStyle=q.c;g.lineWidth=2.6;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.07,q.y-q.vy*.07);g.stroke();return true});g.globalAlpha=1};
 requestAnimationFrame(frame)}
tick();
})();
