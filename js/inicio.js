// ---------- moldura, navegação e eventos ----------
function ladoVer(){const h=location.hash.slice(1),b=(a,v,t,s,on,c='')=>`<button data-a="${a}" data-v="${v}" class="${c}" aria-current="${!!on}"><b>${t}</b><span>${s}</span></button>`,l=S.tela=='login';
 $('#ver').innerHTML=`<h2>Ver o app como</h2>${b('como','camila','Membro','Camila, viajante e cliente da agência',!l&&!dono())}${b('como','matheus','Mateus','Dono e moderador, no celular',!l&&dono())}${b('full','painel','Painel do Mateus','Agência, financeiro e estatísticas, em tela cheia')}${b('sair','','Voltar ao login','Tela de abertura, com a logo',l)}${b('full','monetizacao','Monetização','Por onde o Mateus ganha dinheiro no app',0,'din')}`}
document.addEventListener('click',e=>{if(e.target.id=='folha')return A.fechaf();const ver=$('#ver');if(e.target.closest('#menu-m')){ver.classList.add('ab');return}
 const b=e.target.closest('[data-a]');if(ver.classList.contains('ab')&&(b||!e.target.closest('#ver')))ver.classList.remove('ab');if(!b)return;if(b.closest('.previa')){e.preventDefault();if(b.closest('.fon'))PN.a.vernoapp();return}
 const f=A[b.dataset.a]||(window.PN&&PN.a[b.dataset.a]);if(f)f(b.dataset.v||'',b)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');e.preventDefault();if(f&&!f.closest('.previa'))FORM[f.dataset.form]?.(f)});
let tq=0,tqi='';document.addEventListener('pointerup',e=>{const c=e.target.closest('[data-dbl]');if(!c||c.closest('.previa'))return;const n=Date.now(),id=c.dataset.dbl;if(n-tq<330&&tqi==id){if(!S.curt.has(id))A.curtir(id);const p=$('#po-'+id+' .ft');p.insertAdjacentHTML('beforeend',`<span class="boom">${ic('heart')}</span>`);setTimeout(()=>$('.boom',p)?.remove(),820);tq=0}else{tq=n;tqi=id}});
document.addEventListener('input',e=>{const t=e.target;if(t.closest('.previa'))return;if(t.id=='bq')$('#bres').innerHTML=buscar(t.value);if(t.id=='nota-aula')S.notas=t.value;if(t.id=='cmes'){S.cofre.mes=+t.value;$('#cmesv').textContent=nf(+t.value);$('#cres').innerHTML=cofreTxt()}window.PN&&PN.input(e)});
document.addEventListener('change',e=>{if(e.target.id=='arq'&&e.target.files[0]){guardaNova();S.nova.img=URL.createObjectURL(e.target.files[0]);pinta()}window.PN&&PN.change?.(e)});
document.addEventListener('focusin',e=>{if(e.target.id=='rst'){clearTimeout(stT);$$('.bs .a b').forEach(b=>b.style.animationPlayState='paused')}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){if($('#folha').innerHTML)A.fechaf();else if($('#cheia').innerHTML)A.fechast();else if(!$('#full').hidden)location.hash=''}if($('.st .z')&&!/INPUT|TEXTAREA/.test(e.target.tagName)){if(e.key=='ArrowRight')$('.st .z+.z').click();if(e.key=='ArrowLeft')$('.st .z').click()}});
function rota(){const h=location.hash.slice(1),v=h.split('-')[0],f=['painel','monetizacao'].includes(v);$('#full').hidden=!f;$('#palco').inert=f;if(f){clearTimeout(stT);fecha();PN.abre(v,h)}else{$('#full').innerHTML='';if(['membro','matheus'].includes(h)&&S.eu!=(h=='membro'?'camila':h)||h=='membro'&&S.tela=='login')A.como(h=='membro'?'camila':h);else pinta()}ladoVer()}
addEventListener('hashchange',rota);
// ---------- arrastar com o mouse, setas nos carrosséis, deslizar para voltar ----------
const HS='.rola,.sts,.car,.kan,.tw,.hmx',VS='#tela,.sheet,.rolay,.mio,.mo';let G0=null,trava=0;
const podeH=e=>e&&e.scrollWidth>e.clientWidth+4;
document.addEventListener('dragstart',e=>{if(e.target.tagName=='IMG')e.preventDefault()});
document.addEventListener('pointerdown',e=>{trava=0;if(e.button||e.target.closest('input,textarea,select,summary,.setas'))return;const t=e.target;let h=t.closest(HS);while(h&&!podeH(h))h=h.parentElement?.closest(HS);G0={x:e.clientX,y:e.clientY,h,v:t.closest(VS),st:t.closest('.st'),m:e.pointerType=='mouse',lx:e.clientX,ly:e.clientY,vx:0,vy:0,t:e.timeStamp,eixo:''}});
document.addEventListener('pointermove',e=>{const g=G0;if(!g){setas(e);return}const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.eixo&&Math.hypot(dx,dy)>7){g.eixo=Math.abs(dx)>Math.abs(dy)?'x':'y';if(g.m||g.st)trava=1;if(g.m){document.body.classList.add('arr');if(g.eixo=='x'&&g.h)g.h.style.scrollSnapType='none'}}if(!g.eixo)return;const dt=Math.max(1,e.timeStamp-g.t),k=.6;g.vx=g.vx*(1-k)+(e.clientX-g.lx)/dt*k;g.vy=g.vy*(1-k)+(e.clientY-g.ly)/dt*k;
 if(g.m&&!g.st){if(g.eixo=='x'&&g.h)g.h.scrollLeft-=e.clientX-g.lx;if(g.eixo=='y'&&g.v&&!t2mapa(e))g.v.scrollTop-=e.clientY-g.ly}g.lx=e.clientX;g.ly=e.clientY;g.t=e.timeStamp});
const t2mapa=()=>false;
function assenta(h,vx){const alvo=h.scrollLeft-vx*220,f=[...h.children],pad=parseFloat(getComputedStyle(h).scrollPaddingLeft)||0,b=h.getBoundingClientRect().left;let m=null;if(h.matches('.tw,.hmx'))m=alvo;else f.forEach(c=>{const x=c.getBoundingClientRect().left-b+h.scrollLeft-pad;if(m===null||Math.abs(x-alvo)<Math.abs(m-alvo))m=x});h.scrollTo({left:m,behavior:'smooth'});setTimeout(()=>h.style.scrollSnapType='',420)}
function solta(e){const g=G0;G0=null;document.body.classList.remove('arr');if(!g||!g.eixo)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(g.st&&e.type!='pointercancel'){if(dy>90)A.fechast();else if(Math.abs(dx)>50&&$('.st .z'))$(dx<0?'.st .z+.z,.st .z:last-of-type':'.st .z')&&(ST.r!=null&&$('.ret')?(dx<0?A.rtp():A.rtv()):(dx<0?A.stp():A.stv()));trava=1;return}
 const fr=$('#fone').getBoundingClientRect();if(g.eixo=='x'&&g.x-fr.left<30&&g.x>=fr.left&&dx>70&&$('#full').hidden&&S.hist.length&&S.tela!='login'){trava=1;return volta()}
 if(!g.m)return;if(g.eixo=='x'&&g.h)assenta(g.h,g.vx);if(g.eixo=='y'&&g.v){let v=g.vy*16;const el=g.v;(function r(){if(Math.abs(v)<.4||G0)return;el.scrollTop-=v;v*=.94;requestAnimationFrame(r)})()}}
document.addEventListener('pointerup',solta);document.addEventListener('pointercancel',solta);
document.addEventListener('click',e=>{if(trava){trava=0;e.stopPropagation();e.preventDefault()}},true);
document.body.insertAdjacentHTML('beforeend',`<div class="setas" hidden><button aria-label="Anterior">${ic('chevron-left')}</button><button aria-label="Próximo">${ic('chevron-right')}</button></div>`);
const SE=$('.setas');let SA=null;
function setas(e){if(e.pointerType!='mouse')return;if(e.target.closest?.('.setas'))return;let h=e.target.closest?.(HS);while(h&&!podeH(h))h=h.parentElement?.closest(HS);SA=h&&!h.closest('.previa')?h:null;poeSetas()}
function poeSetas(){if(!SA||!SA.isConnected){SE.hidden=true;return}const r=SA.getBoundingClientRect(),y=Math.max(60,Math.min(innerHeight-60,r.top+(SA.matches('.sts')?40:r.height/2)));SE.hidden=false;const [a,b]=SE.children;a.style.cssText=`left:${r.left+8}px;top:${y}px`;b.style.cssText=`left:${r.right-48}px;top:${y}px`;a.hidden=SA.scrollLeft<6;b.hidden=SA.scrollLeft>SA.scrollWidth-SA.clientWidth-6}
SE.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!SA)return;const n=b==SE.children[0]?-1:1,w=SA.matches('.car,.trilho')?SA.clientWidth*.9:SA.clientWidth*.7,h=SA;h.style.scrollSnapType='none';h.scrollBy({left:n*w,behavior:'smooth'});setTimeout(()=>{assenta(h,0);poeSetas()},380);setTimeout(poeSetas,850)});
document.addEventListener('scroll',e=>{const h=e.target;if(!h.matches)return;if(h==SA)poeSetas();else if(!SE.hidden&&h.matches(VS))SE.hidden=true;const p=h.matches('.car')?$('.pts',h.parentNode):h.matches('.trilho')?h.nextElementSibling:null;if(p){const n=Math.round(h.scrollLeft/(h.scrollWidth-h.clientWidth||1)*(p.children.length-1));[...p.children].forEach((x,i)=>x.classList.toggle('on',i==n))}},true);
document.addEventListener('wheel',e=>{const h=e.target.closest?.('.rola,.sts,.car');if(h&&podeH(h)&&e.shiftKey&&!e.deltaX){h.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('#logo-lado').innerHTML=LOGO();
document.body.insertAdjacentHTML('beforeend',`<button id="menu-m">${ic('users','p')}Ver como</button>`);
pinta(1);rota();
