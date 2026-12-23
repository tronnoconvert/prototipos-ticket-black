// ---------- Movimento: toque, cor, transição de telas, números que contam ----------
// Tudo passa por aqui, sem animação espalhada pelas telas. Quem pede menos movimento no aparelho não vê nada disso.
(()=>{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.documentElement.classList.add('mov');
const MOLA='cubic-bezier(.3,1.7,.5,1)',SUAVE='cubic-bezier(.2,.8,.2,1)',CORES=['#43c0d3','#ff7d5c','#ffffff'];
$('#fone').insertAdjacentHTML('beforeend','<div class="ef" aria-hidden="true"></div>');
document.body.insertAdjacentHTML('beforeend','<div class="ef fora" aria-hidden="true"></div>');
const camada=()=>$('#full').hidden?$('#fone>.ef'):$('.ef.fora');
const no=(r,c)=>{const b=c.getBoundingClientRect();return {x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height}};
const mesmo=(a,v)=>$$('[data-a]').find(b=>b.dataset.a==a&&(b.dataset.v||'')==v&&!b.closest('.previa')&&b.offsetWidth);

// cor que se espalha a partir do dedo
const ALVO='.bt,.ch,.faixa,.seg button,.recb,.cx,.bh,.qi,.fo,.lat button,.menb button,#ver button,.lista>button,.setas button,.pr,.mos .ft,.mos .vid,.ind,.at>span,.mais,.ib,.ac button';
function tinta(b,x,y){const t=b.matches(ALVO)?b:b.querySelector('.at>span,.mais')||b.querySelector(':scope>span:first-child');const a=t&&(t.matches(ALVO)||b.matches('.at'))?t:null;if(!a)return;
 const r=a.getBoundingClientRect(),cs=getComputedStyle(a),m=/(\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(cs.backgroundColor)||[],claro=(m[4]===undefined||+m[4]>.5)&&+m[1]>170&&+m[2]>170,foto=a.matches('.pr,.ft,.ind'),d=2*Math.hypot(r.width,r.height);
 const w=document.createElement('i');w.className='tinta';w.style.cssText=`width:${r.width}px;height:${r.height}px;border-radius:${cs.borderRadius};${foto?'z-index:3':''}`;
 const p=document.createElement('u');p.style.cssText=`left:${x-r.left}px;top:${y-r.top}px;width:${d}px;height:${d}px;background:${foto?'#ffffff55':claro?'var(--mar)':a.matches('.recb,.vid,.b1')?'#ffffff88':'#43c0d399'}`;w.append(p);
 if(cs.position=='static')a.classList.add('pos');a.classList.add('iso');a.prepend(w);
 p.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.55},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:620,easing:SUAVE}).onfinish=()=>{w.remove();if(!a.querySelector(':scope>.tinta'))a.classList.remove('iso','pos')}}

// partículas
function solta(r,n=12,cores=CORES,f=1){const c=camada(),q=no(r,c),cx=q.x+q.w/2,cy=q.y+q.h/2;for(let i=0;i<n;i++){const e=document.createElement('i'),a=i/n*6.28+Math.random()*.5,d=(26+Math.random()*34)*f,t=4+Math.random()*5;e.style.cssText=`left:${cx}px;top:${cy}px;width:${t}px;height:${i%3?t:t*2.2}px;border-radius:${i%3?'50%':'2px'};background:${cores[i%cores.length]}`;c.append(e);e.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${a*90}deg) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d*1.2+22*f}px) rotate(${a*160}deg) scale(0)`,opacity:0}],{duration:640+Math.random()*320,easing:SUAVE}).onfinish=()=>e.remove()}}
// avião que decola do botão quando um pedido é enviado
function decola(r){const c=camada(),q=no(r,c),W=c.clientWidth,e=document.createElement('span');e.className='jato';e.innerHTML=ic('plane');const x=q.x+q.w/2,y=q.y+q.h/2;e.style.cssText=`left:${x}px;top:${y}px`;c.append(e);
 e.animate([{transform:'translate(-50%,-50%) scale(.5) rotate(0deg)',opacity:0},{transform:'translate(-50%,-90%) scale(1.5) rotate(-8deg)',opacity:1,offset:.22},{transform:`translate(${W-x+60}px,${-Math.min(y+40,380)}px) scale(.9) rotate(8deg)`,opacity:1}],{duration:1050,easing:'cubic-bezier(.5,0,.6,1)'}).onfinish=()=>e.remove();solta(r,22,CORES,2.1)}

// cada ação com o seu gesto
const G={curtir:[{scale:1},{scale:.6},{scale:1.45},{scale:1}],palma:[{rotate:'0deg'},{rotate:'-24deg'},{rotate:'20deg'},{rotate:'-12deg'},{rotate:'0deg'}],salvar:[{translate:'0 0'},{translate:'0 -9px'},{translate:'0 3px'},{translate:'0 0'}],envia:[{translate:'0 0',opacity:1},{translate:'16px -16px',opacity:0,offset:.45},{translate:'-12px 12px',opacity:0,offset:.46},{translate:'0 0',opacity:1}],sino:[{rotate:'0deg'},{rotate:'18deg'},{rotate:'-16deg'},{rotate:'9deg'},{rotate:'0deg'}],salto:[{scale:1},{scale:.78},{scale:1.22},{scale:1}]};
G.palmap=G.palmag=G.oi=G.palma;G.rec=G.recpost=G.recok=G.envia;
const FESTA={curtir:['#ff7d5c','#ffb29f','#fff'],palma:['#43c0d3','#b9eef5','#fff'],palmap:['#43c0d3','#b9eef5','#fff'],oi:['#43c0d3','#fff'],seguir:CORES,recok:CORES,salvar:['#fff','#43c0d3'],agrec:['#43c0d3','#b9eef5','#fff'],agpag:['#43c0d3','#fff'],votar:CORES};
let toque=null,capa=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,label.qd');if(!b||e.button||b.disabled||b.closest('.previa'))return;const x=e.clientX,y=e.clientY;clearTimeout(toque?.t);toque={x,y,t:setTimeout(()=>{if(b.isConnected){tinta(b,x,y);toque&&(toque.ok=1)}},45)}},{passive:true});
document.addEventListener('pointermove',e=>{if(toque&&Math.hypot(e.clientX-toque.x,e.clientY-toque.y)>8)clearTimeout(toque.t)},{passive:true});
document.addEventListener('pointercancel',()=>clearTimeout(toque?.t));
document.addEventListener('click',e=>{if(trava||e.defaultPrevented)return;const b=e.target.closest('[data-a]');if(!b||b.closest('.previa'))return;
 const a=b.dataset.a,v=b.dataset.v||'',r=b.getBoundingClientRect(),ped=S.pedidos.length,foi=b.getAttribute('aria-pressed'),seg=S.segue.size,sal=S.salvo.size,x=e.clientX||r.left+r.width/2,y=e.clientY||r.top+r.height/2;
 try{navigator.vibrate?.(8)}catch{}
 // guarda a foto tocada para ela crescer até a próxima tela
 capa=null;if(a=='go'){const f=$('img',b);if(f&&!f.closest('.av')){const q=f.getBoundingClientRect();if(q.width>90&&q.height>90)capa={src:f.src,q,raio:getComputedStyle(b).borderRadius,t:Date.now()}}}
 queueMicrotask(()=>setTimeout(()=>{const n=b.isConnected?b:mesmo(a,v);
  if(S.pedidos.length>ped)decola(r);
  else if(FESTA[a]){const ligou=a=='salvar'?S.salvo.size>sal:a=='seguir'?S.segue.size>seg:foi!='true';if(ligou){const s=n&&$('.i',n);solta((s||b.isConnected&&b||{getBoundingClientRect:()=>r}).getBoundingClientRect(),a=='recok'?22:12,FESTA[a],a=='recok'?1.8:1)}}
  if(!n)return;if(n!=b||!toque?.ok)tinta(n,x,y);
  const s=$(':scope .i',n);if(s)s.animate(G[a]||(a=='go'&&v=='notif'?G.sino:G.salto),{duration:a=='curtir'||a.startsWith('palma')?520:380,easing:SUAVE});
  if(n!=b)n.animate([{scale:.95},{scale:1.03},{scale:1}],{duration:320,easing:SUAVE})},0))},true);

// números que contam até o valor
const NUM=/^((?:- )?(?:R\$\s?)?)([\d.]+)((?:,\d+)?\s?(?:%|mil)?)$/;
function conta(el){if(el.children.length||el.dataset.ct)return;const o=el.textContent,m=NUM.exec(o.trim());if(!m)return;const n=+m[2].replace(/\./g,'');if(!(n>4)||!isFinite(n))return;el.dataset.ct=1;const t0=performance.now(),D=750;(function q(t){const k=Math.min(1,Math.max(0,(t-t0)/D)),z=1-Math.pow(1-k,4);if(!el.isConnected)return;el.textContent=k<1?m[1]+nf(Math.round(n*z))+m[3]:o;if(k<1)requestAnimationFrame(q)})(t0)}

// peças que surgem ao rolar
const PECA='.po,.mos>*,.cx,.faixa,.recb,.ind,.lista>*,.nfl,.g4>*,.g2>*,.g3>*,.rola>*,.sts>*,.cab,.gr>*,.viv,.qu,.k,.fo,.emb,.cols,.hb,.embs>*,.lemb>*',NUMS='.dt b,.k b,.hn,.wg>b,.nt .n,.big,.pt3 b,.cx>b,.cx b[style*="font-size"],.gd b';
let vigia=null;
function surge(raizEl,box){vigia?.disconnect();const visto=new WeakSet();vigia=new IntersectionObserver(l=>{let i=0;l.forEach(x=>{if(!x.isIntersecting||visto.has(x.target))return;const el=x.target;visto.add(el);vigia.unobserve(el);
  if(el.matches(NUMS))conta(el);
  if(!el.matches(PECA))return;const lado=el.parentElement.matches('.rola,.sts');
  if(el.matches('.cols'))return $$('.co i',el).forEach((b,j)=>b.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:620,delay:j*14,easing:SUAVE,fill:'backwards'}));
  if(el.matches('.hb'))return $$('u i',el).forEach((b,j)=>b.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:620,delay:j*60,easing:SUAVE,fill:'backwards'}));
  const at=Math.min(i++,9)*38;el.animate([{opacity:0,translate:lado?'46px 0':'0 30px',scale:.965},{opacity:1,translate:'0 0',scale:1}],{duration:520,delay:at,easing:SUAVE,fill:'backwards'})})},{root:box,rootMargin:'0px 60px 0px 60px'});
 $$(PECA+','+NUMS,raizEl).forEach(el=>{if(el.closest('.previa'))return;const pai=el.parentElement.closest(PECA);if(el.matches(NUMS)||el.matches('.cols,.hb')||!pai||pai.matches('.qu'))vigia.observe(el)})}

// troca de tela: avança, volta ou muda de aba, e a foto tocada cresce até a capa
const ABAS=['home','explorar','viagens','gestao','perfil'];let ant='',tam=0,barX=null;
const pinta0=pinta;pinta=function(topo){pinta0(topo);if(topo&&$('.setas'))$('.setas').hidden=true;const n=S.hist.length,e=$('#tela'),tl=$('.tl',e),mudou=ant!=S.tela+S.arg;
 const on=$('.barra .on'),bx=on?on.offsetLeft+on.offsetWidth/2:null;
 if(on){const t=document.createElement('i');t.className='tr';t.style.left=bx+'px';$('.barra').append(t);if(topo&&barX!=null&&barX!=bx){t.animate([{left:barX+'px',width:'18px'},{width:'46px',offset:.5},{left:bx+'px',width:'18px'}],{duration:420,easing:SUAVE});$('.i,.av',on)?.animate([{translate:'0 0',scale:1},{translate:'0 -8px',scale:1.2},{translate:'0 0',scale:1}],{duration:460,easing:MOLA})}barX=bx}
 if(topo&&mudou&&tl){tl.style.animation='none';const a=ABAS.indexOf(ant.replace(/:.*/,'')),b=ABAS.indexOf(S.tela),dx=n>tam?64:n<tam&&n?-64:a>-1&&b>-1?Math.sign(b-a)*44:0;
  tl.animate([{opacity:0,transform:dx?`translateX(${dx}px)`:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:340,easing:SUAVE});
  if(capa&&Date.now()-capa.t<400)cresce(capa,tl);capa=null;if($('#full').hidden)surge(e,e)}
 ant=S.tela+S.arg;tam=n};
function cresce(c,tl){const d=$('.capa>img',tl);if(!d||d.src!=c.src)return;const l=$('#fone>.ef'),p=no(c.q,l),W=d.offsetWidth,H=d.offsetHeight,f=document.createElement('img');f.src=c.src;f.alt='';l.append(f);d.style.visibility='hidden';
 f.animate([{left:p.x+'px',top:p.y+'px',width:p.w+'px',height:p.h+'px',borderRadius:c.raio},{left:(d.getBoundingClientRect().left-tl.getBoundingClientRect().left)+'px',top:'0px',width:W+'px',height:H+'px',borderRadius:'0px'}],{duration:420,easing:SUAVE,fill:'forwards'}).onfinish=()=>{d.style.visibility='';f.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'}).onfinish=()=>f.remove()}}

// painel e monetização
const painel0=painel;painel=function(topo){painel0(topo);if(topo){const m=$('.mio');surge(m,m);$$('.li svg',m).forEach(s=>s.animate([{clipPath:'inset(-10% 100% -10% 0)'},{clipPath:'inset(-10% 0 -10% 0)'}],{duration:1100,easing:SUAVE}))}};
const monet0=monet;let foA=null;monet=function(){monet0();if(foA===null||foA!=PN.fo){$('#mfone')?.animate([{opacity:.2,transform:`translateX(${PN.fo>=(foA||0)?40:-40}px) scale(.96)`},{opacity:1,transform:'none'}],{duration:420,easing:SUAVE});$('.fo.on .mais2')?.animate([{opacity:0,translate:'0 -10px'},{opacity:1,translate:'0 0'}],{duration:320,easing:SUAVE})}foA=PN.fo};

// a capa se move mais devagar que a tela
$('#tela').addEventListener('scroll',e=>{const c=$('#tela .sobre+.capa>img');if(c){const y=Math.min(330,e.target.scrollTop);c.style.translate=`0 ${y*.35}px`;c.style.scale=1+y/1600}},{passive:true});
})();
