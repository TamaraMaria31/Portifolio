
const MODES={focus:{s:25*60,label:'Foco',color:'#7c3aed'},short:{s:5*60,label:'Pausa Curta',color:'#9d5cf5'},long:{s:15*60,label:'Pausa Longa',color:'#c084fc'}};
const CIRC=2*Math.PI*116;
let mode='focus',running=false,tick=null,total=0,remain=0,done=0;
let st=JSON.parse(localStorage.getItem('pom_st')||'{"n":0,"m":0,"h":0,"d":""}');
const today=new Date().toDateString();
if(st.d!==today){st.h=0;st.d=today;save()}

function save(){localStorage.setItem('pom_st',JSON.stringify(st))}

function setMode(m){
  if(running)return;
  mode=m;
  document.querySelectorAll('.mode-tab').forEach(b=>b.classList.remove('on'));
  document.getElementById({focus:'tbF',short:'tbS',long:'tbL'}[m]).classList.add('on');
  total=MODES[m].s;remain=total;
  document.getElementById('df').style.stroke=MODES[m].color;
  render();
}

function render(){
  const mm=Math.floor(remain/60),ss=remain%60;
  document.getElementById('td').textContent=`${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
  document.getElementById('ml').textContent=MODES[mode].label;
  const pct=remain/total;
  document.getElementById('df').style.strokeDashoffset=CIRC*(1-pct);
  document.title=`${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')} — Pomodoro`;
  renderDots();
}

function renderDots(){
  document.getElementById('sdots').innerHTML=Array.from({length:4},(_,i)=>{
    const c=i<done%4?'done':i===done%4&&mode==='focus'?'now':'';
    return`<div class="sdot ${c}"></div>`;
  }).join('');
}

function toggle(){
  if(running){
    clearInterval(tick);running=false;
    document.getElementById('pb').textContent='▶ CONTINUAR';
  }else{
    running=true;
    document.getElementById('pb').textContent='⏸ PAUSAR';
    tick=setInterval(()=>{remain--;render();if(remain<=0){clearInterval(tick);running=false;onDone()}},1000);
  }
}

function onDone(){
  document.getElementById('pb').textContent='▶ INICIAR';
  if(mode==='focus'){
    done++;st.n++;st.m+=25;st.h++;save();
    document.getElementById('sn').textContent=st.n;
    document.getElementById('sm').textContent=st.m;
    document.getElementById('sh').textContent=st.h;
    notify('🍅 Pomodoro completo! Descanse um pouco.');
    setTimeout(()=>setMode(done%4===0?'long':'short'),800);
  }else{
    notify('⏰ Pausa acabou. Hora de focar!');
    setTimeout(()=>setMode('focus'),800);
  }
}

function reset(){
  clearInterval(tick);running=false;
  remain=total;
  document.getElementById('pb').textContent='▶ INICIAR';
  document.title='Pomodoro — Tamara Maria';
  render();
}

function notify(msg){
  const n=document.getElementById('notif');
  n.textContent=msg;n.classList.add('show');
  setTimeout(()=>n.classList.remove('show'),3200);
  if(typeof Notification!=='undefined'&&Notification.permission==='granted')new Notification('Pomodoro',{body:msg});
}

document.getElementById('sn').textContent=st.n;
document.getElementById('sm').textContent=st.m;
document.getElementById('sh').textContent=st.h;
setMode('focus');
if(typeof Notification!=='undefined'&&Notification.permission==='default')Notification.requestPermission();