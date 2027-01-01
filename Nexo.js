(function(){
var PIX='00020126580014br.gov.bcb.pix01365d138b18-9ff5-428b-9872-f07c698fb6415204000053039865802BR5925ISAQUE DOS SANTOS SILVEIR6009Sao Paulo62290525REC6B2D0D6F7F1813026328976304BA61';
var ZAP='https://wa.me/5511969896633',MANGA='https://claude.ai/artifact/2z9JEEaebbJEUrxnT7xmDB',TIK='https://www.tiktok.com/@crnicas.do.ncleo';
var P={ren:'Ren Kurogami: chamado de vazio, descobre que pode copiar o que observa.',mira:'Mira: domina a água e anota no caderno as lembranças que Ren perde.',kael:'Kael: usa o fogo. Começa como rival e vira aliado.',dante:'Dante: força da terra. Fala pouco e não deixa ninguém no chão.',adrian:'Dr. Adrian: sabe mais sobre a pulseira do que conta.',elias:'Elias Varn: o observador de casaco cinza, que viu demais.'};
var css='#nx *{box-sizing:border-box;font-family:Georgia,serif}#nxo{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9999;background:#8b2be2;color:#fff;border:2px solid #e0b3ff;border-radius:30px;padding:13px 20px;font-weight:bold;font-size:16px}#nxp{position:fixed;left:8px;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));max-width:420px;margin-left:auto;height:65%;z-index:9999;display:flex;flex-direction:column;background:#0d0618;color:#fff;border:2px solid #a23cf5;border-radius:6px;box-shadow:0 0 24px #a23cf588;text-align:left}#nxp[hidden]{display:none}#nxh{padding:10px 14px;border-bottom:1px solid #a23cf5;font-weight:bold}#nxm{flex:1;overflow:auto;padding:10px}#nxm div{margin:8px 0;padding:10px;border-radius:8px;background:#1b0d2e;white-space:pre-line;line-height:1.5}#nxm .eu{background:#5b2a8c;margin-left:40px}#nxm a{display:block;color:#e0b3ff;margin-top:6px;font-weight:bold}#nx .c{display:flex;gap:6px;overflow-x:auto;padding:6px 10px}#nx .c button{flex:none}#nx button{cursor:pointer}#nx .c button,#nxm button,#nxf button{background:#1b0d2e;color:#fff;border:1px solid #a23cf5;border-radius:8px;padding:9px 11px;margin-top:4px}#nxf{display:flex;gap:6px;padding:8px}#nxf input{flex:1;min-width:0;background:#1b0d2e;color:#fff;border:1px solid #a23cf5;border-radius:8px;padding:10px;font-size:16px}';
var w=document.createElement('div');w.id='nx';
w.innerHTML='<style>'+css+'</style><div id="nxp" hidden><div id="nxh">Nexo, guardião do Núcleo</div><div id="nxm" aria-live="polite"></div><div class="c"></div><form id="nxf"><input aria-label="Mensagem" placeholder="Pergunte ou digite /ajuda"><button>Enviar</button></form></div><button id="nxo" type="button">Falar com Nexo</button>';
document.body.appendChild(w);
var m=w.querySelector('#nxm'),painel=w.querySelector('#nxp'),inp=w.querySelector('input');
function fala(t,eu){var d=document.createElement('div');d.textContent=t;if(eu)d.className='eu';m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
function link(d,t,u){var a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener';d.appendChild(a);m.scrollTop=m.scrollHeight}
var R={
ajuda:function(){fala('Meus comandos:\n/historia\n/personagens\n/manga\n/redes\n/apoiar\n/autor\n/ajuda')},
historia:function(){fala('Na noite em que o céu se abriu, Ren perdeu o irmão e ganhou uma pulseira que não pode tirar. Dez anos depois, chamado de vazio por não ter Talento, ele entra na Academia Vértice e descobre que consegue copiar poderes. Mas cada passo rumo à verdade cobra um pedaço das suas lembranças.')},
personagens:function(){fala(Object.keys(P).map(function(k){return P[k]}).join('\n\n'))},
manga:function(){link(fala('O mangá está aqui:'),'Ler o mangá',MANGA)},
redes:function(){link(fala('Acompanhe os capítulos em vídeo:'),'Abrir o TikTok',TIK)},
apoiar:function(){var d=fala('Apoie o mangá com um Pix no valor que quiser. Copie o código e cole no app do banco, em Pix Copia e Cola.'),b=document.createElement('button');b.type='button';b.textContent='Copiar código Pix';b.onclick=function(){navigator.clipboard.writeText(PIX).then(function(){b.textContent='Copiado!'},function(){fala(PIX)})};d.appendChild(document.createElement('br'));d.appendChild(b);m.scrollTop=m.scrollHeight},
autor:function(){link(fala('O autor de Crônicas do Núcleo é Isaque dos Santos Silveira. Quer falar com ele?'),'Chamar no WhatsApp',ZAP)}};
function responde(t){
var s=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),c=s.replace(/^\//,'');
if(R.hasOwnProperty(c))return R[c]();
var nome=Object.keys(P).filter(function(k){return new RegExp('\\b'+k+'\\b').test(s)})[0];
if(nome)return fala(P[nome]);
var regras=[[/autor|criador|isaque|quem (fez|criou|escreveu)|sobre (voce|vc|ele)\b|contato|whats|zap/,'autor'],[/pix|apoi|doar|ajudar o/,'apoiar'],[/personage/,'personagens'],[/historia|resumo|sobre o que/,'historia'],[/\bler\b|manga|capitulo/,'manga'],[/tiktok|rede|video/,'redes'],[/ajuda|comando/,'ajuda']];
for(var i=0;i<regras.length;i++)if(regras[i][0].test(s))return R[regras[i][1]]();
if(/^(oi|ola|bom dia|boa tarde|boa noite|e ai|salve)\b/.test(s))return fala('Oi! Eu sou o Nexo. Posso contar a história, apresentar os personagens ou te levar ao mangá.');
fala('Essa eu ainda não sei responder. Digite /ajuda para ver o que eu faço, ou /autor para falar com quem criou a obra.')}
function envia(t){fala(t,true);responde(t)}
['historia','personagens','manga','apoiar','autor','ajuda'].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent='/'+k;b.onclick=function(){envia('/'+k)};w.querySelector('.c').appendChild(b)});
w.querySelector('#nxf').onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(t){inp.value='';envia(t)}};
w.querySelector('#nxo').onclick=function(){painel.hidden=!painel.hidden;this.textContent=painel.hidden?'Falar com Nexo':'Fechar';if(!painel.hidden&&!m.firstChild)fala('Oi! Eu sou o Nexo, guardião do Núcleo. Toque num comando ou faça sua pergunta.')};
})();new MutationObserver(function(){document.getElementById('nx').hidden=!!document.querySelector('body > iframe')}).observe(document.body,{childList:true});
;(function(){
var nx=document.getElementById('nx'),m=nx.querySelector('#nxm');
function livro(){var f=document.querySelector('body > iframe');try{return f&&f.contentDocument}catch(e){return null}}
function fala(t){var d=document.createElement('div');d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight}
function botao(d,re){return [].slice.call(d.querySelectorAll('button,a')).filter(function(b){return [b.textContent,b.title,b.getAttribute('aria-label')].some(function(x){return x&&re.test(x.trim())})})[0]}
var C=[[/maior|aument/,/^a\s*\+|^\+$|aumentar|maior/i,'Letra maior.'],[/menor|diminu/,/^a\s*[-−–]|^[-−–]$|diminuir|menor/i,'Letra menor.'],[/proxim|avanc/,/^[›>→]$|pr[oó]xim/i,'Página seguinte.'],[/voltar|anterior/,/^[‹<←]$|anterior/i,'Voltei uma página.'],[/marcado/,/ir ao marcado/i,'Fui para a página marcada.'],[/marcar/,/marcar aqui/i,'Página marcada.']];
nx.addEventListener('submit',function(e){
var i=nx.querySelector('input'),s=i.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
var cap=s.match(/^\/?(?:ir (?:para o |ao )?)?cap(?:itulo)?\s*(\d+)/);
var c=/^\/?(letra|fonte|pagina|aument|diminu|proxim|avanc|voltar|anterior|marcar|maior|menor)|marcado/.test(s)&&C.filter(function(x){return x[0].test(s)})[0];
if(!cap&&!c)return;
e.preventDefault();e.stopPropagation();i.value='';
var d=livro();
if(!d)return fala('Abra o livro primeiro, depois me peça de novo.');
if(cap){var sel=d.querySelector('select'),re=new RegExp('cap[ií]tulo\\s*'+cap[1]+'(?!\\d)','i');
var op=sel&&[].slice.call(sel.options).filter(function(o){return re.test(o.textContent)})[0];
if(!op)return fala('Não achei o capítulo '+cap[1]+'.');
sel.value=op.value;sel.dispatchEvent(new d.defaultView.Event('change',{bubbles:true}));return fala('Abri o '+op.textContent+'.')}
var b=botao(d,c[1]);
if(!b)return fala('Não achei esse botão no livro.');
b.click();fala(c[2])},true);
function lugar(){var aberto=!!livro(),o=nx.querySelector('#nxo');nx.hidden=false;o.style.top=aberto?'6px':'';o.style.bottom=aberto?'auto':'';o.style.padding=aberto?'7px 12px':'';
if(aberto&&!nx.dataset.dica){nx.dataset.dica=1;fala('No livro, digite: maior, menor, próxima, voltar, capítulo 5, marcar ou ir ao marcado.')}}
new MutationObserver(lugar).observe(document.body,{childList:true});
})();
