const LC={'JavaScript':'#f1e05a','Python':'#3572A5','TypeScript':'#2b7489','HTML':'#e34c26','CSS':'#563d7c','Java':'#b07219','Go':'#00ADD8','Rust':'#dea584','C++':'#f34b7d','Ruby':'#701516'};
function fmt(n){return n>=1000?(n/1000).toFixed(1)+'k':String(n)}
function quick(u){document.getElementById('inp').value=u;search()}
async function search(){
  const u=document.getElementById('inp').value.trim();
  if(!u)return;
  document.getElementById('err').className='err';
  document.getElementById('profile').className='profile';
  document.getElementById('loading').className='loading on';
  document.getElementById('goBtn').disabled=true;
  try{
    const[ur,rr]=await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(u)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(u)}/repos?sort=stars&per_page=5`)
    ]);
    if(!ur.ok)throw new Error(ur.status===404?'Usuário não encontrado':'Erro na API');
    const d=await ur.json();
    const repos=await rr.json();
    document.getElementById('av').src=d.avatar_url;
    document.getElementById('pn').textContent=d.name||d.login;
    document.getElementById('ph').textContent='@'+d.login;
    document.getElementById('pb').textContent=d.bio||'';
    let meta='';
    if(d.company)meta+=`<span class="pm">🏢 ${d.company}</span>`;
    if(d.location)meta+=`<span class="pm">📍 ${d.location}</span>`;
    if(d.blog)meta+=`<span class="pm"><a href="${d.blog}" target="_blank" style="color:var(--glow);text-decoration:none">🔗 site</a></span>`;
    document.getElementById('pm').innerHTML=meta;
    document.getElementById('sr').textContent=fmt(d.public_repos);
    document.getElementById('sf').textContent=fmt(d.followers);
    document.getElementById('sg').textContent=fmt(d.following);
    if(Array.isArray(repos)){
      document.getElementById('repos').innerHTML=repos.map(r=>`
        <a class="repo" href="${r.html_url}" target="_blank">
          <div class="repo-name">${r.name}</div>
          <div class="repo-desc">${r.description||'Sem descrição'}</div>
          <div class="repo-meta">
            ${r.language?`<span class="rm"><span class="lang-dot" style="background:${LC[r.language]||'#888'}"></span>${r.language}</span>`:''}
            <span class="rm">★ ${fmt(r.stargazers_count)}</span>
            <span class="rm">⑂ ${fmt(r.forks_count)}</span>
          </div>
        </a>`).join('');
    }
    document.getElementById('profile').className='profile on';
  }catch(e){
    document.getElementById('err').textContent=e.message;
    document.getElementById('err').className='err on';
  }finally{
    document.getElementById('loading').className='loading';
    document.getElementById('goBtn').disabled=false;
  }
}
document.getElementById('inp').addEventListener('keydown',e=>{if(e.key==='Enter')search()});