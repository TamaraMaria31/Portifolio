
let rates={};
let hist=[];

async function fetchRates(){
  try{
    const r=await fetch('https://open.er-api.com/v6/latest/BRL');
    const d=await r.json();
    if(d.result==='success'){
      rates=d.rates;
      document.getElementById('qUSD').textContent=d.rates.USD.toFixed(4);
      document.getElementById('qEUR').textContent=d.rates.EUR.toFixed(4);
      document.getElementById('qGBP').textContent=d.rates.GBP.toFixed(4);
      document.getElementById('qJPY').textContent=d.rates.JPY.toFixed(2);
      document.getElementById('qARS').textContent=d.rates.ARS.toFixed(2);
      document.getElementById('rateDate').textContent='atualizado: '+new Date(d.time_last_update_unix*1000).toLocaleDateString('pt-BR');
      convert();
    }
  }catch{
    rates={USD:.19,EUR:.17,GBP:.15,JPY:28.5,BRL:1,ARS:168,CLP:184,CAD:.26,CNY:1.37};
    document.getElementById('rateDate').textContent='taxas de demonstração';
    convert();
  }
}

function convert(){
  if(!Object.keys(rates).length)return;
  const amt=parseFloat(document.getElementById('amt').value)||0;
  const f=document.getElementById('from').value;
  const t=document.getElementById('to').value;
  const inBRL=f==='BRL'?amt:amt/rates[f];
  const res=inBRL*rates[t];
  const isJPY=t==='JPY'||t==='CLP';
  document.getElementById('to_amt').value=res.toFixed(isJPY?0:2);
  document.getElementById('resAmt').textContent=res.toLocaleString('pt-BR',{minimumFractionDigits:isJPY?0:2,maximumFractionDigits:isJPY?0:2})+' '+t;
  const rate=rates[t]/(f==='BRL'?1:rates[f]);
  document.getElementById('resSub').textContent=`1 ${f} = ${rate.toFixed(isJPY?2:4)} ${t}`;
  if(amt>0)addHist(amt,f,res,t);
}

function addHist(a,f,r,t){
  const entry={f:`${a.toFixed(2)} ${f}`,t:`${r.toFixed(t==='JPY'||t==='CLP'?0:2)} ${t}`};
  if(hist[0]&&hist[0].f===entry.f&&hist[0].t===entry.t)return;
  hist.unshift(entry);if(hist.length>6)hist.pop();
  document.getElementById('hist').innerHTML=hist.map(h=>`<div class="hist-item"><span class="h-from">${h.f}</span><span class="h-to">${h.t}</span></div>`).join('');
}

function swap(){
  const f=document.getElementById('from').value,t=document.getElementById('to').value;
  document.getElementById('from').value=t;document.getElementById('to').value=f;convert();
}
function setFrom(f,t){
  document.getElementById('from').value=f;document.getElementById('to').value=t;
  document.getElementById('amt').value=1;convert();
}

fetchRates();