
const SETS={u:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',l:'abcdefghijklmnopqrstuvwxyz',n:'0123456789',s:'!@#$%^&*()-_=+[]{}|;:,.<>?'};
let pw='',hist=[];
function onLen(){document.getElementById('lenVal').textContent=document.getElementById('lenSlider').value;generate()}
function generate(){
  let charset='';
  if(document.getElementById('ckU').checked)charset+=SETS.u;
  if(document.getElementById('ckL').checked)charset+=SETS.l;
  if(document.getElementById('ckN').checked)charset+=SETS.n;
  if(document.getElementById('ckS').checked)charset+=SETS.s;
  if(!charset){document.getElementById('pwDisplay').textContent='Selecione ao menos uma opção';return}
  const len=+document.getElementById('lenSlider').value;
  pw=Array.from({length:len},()=>charset[Math.floor(Math.random()*charset.length)]).join('');
  document.getElementById('pwDisplay').textContent=pw;
  document.getElementById('copyBtn').textContent='Copiar';
  document.getElementById('copyBtn').className='copy-btn';
  updateStrength();addHist();
}
function updateStrength(){
  let s=0;
  if(pw.length>=8)s++;if(pw.length>=16)s++;
  if(/[A-Z]/.test(pw)&&/[a-z]/.test(pw))s++;
  if(/[0-9]/.test(pw))s++;if(/[^A-Za-z0-9]/.test(pw))s++;
  const lvl=Math.min(4,Math.ceil(s*4/5));
  const lbls=['','Fraca','Razoável','Boa','Forte'];
  const cls=['','s1','s2','s3','s4'];
  for(let i=1;i<=4;i++){const el=document.getElementById('b'+i);el.className='sb'+(i<=lvl?' '+cls[lvl]:'')}
  document.getElementById('strLabel').textContent=lbls[lvl]||'—';
}
function addHist(){
  if(hist[0]===pw)return;
  hist.unshift(pw);if(hist.length>6)hist.pop();
  document.getElementById('hist').innerHTML=hist.map(p=>`
    <div class="hist-item">
      <span class="hist-pw">${p.length>28?p.slice(0,28)+'…':p}</span>
      <button class="hist-copy" onclick="navigator.clipboard.writeText('${p}')"></button>
    </div>`).join('');
}
function doCopy(){
  if(!pw)return;
  navigator.clipboard.writeText(pw).then(()=>{
    const b=document.getElementById('copyBtn');
    b.textContent='✓ Copiado!';b.className='copy-btn ok';
    setTimeout(()=>{b.textContent='Copiar';b.className='copy-btn'},2000);
  });
}
generate();
