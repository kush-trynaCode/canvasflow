const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`)
const safe=u=>!u?'':/^https?:\/\//i.test(u)?u:/^[a-z]+:/i.test(u)?'':'https://'+u
const BG={paper:['#f6f3ec','#1d1c19'],white:['#ffffff','#171717'],mist:['#e9eef3','#17202a'],night:['#141318','#f4f2f7']}
const FONT={serif:"'Fraunces',Georgia,serif",sans:"'Manrope',system-ui,sans-serif",grotesk:"'Space Grotesk',Arial,sans-serif"}
const DEF={minimal:'sans',editorial:'serif',bold:'grotesk'}
export function render(p){const u=p.profile,[bg,fg]=BG[p.bg],a=/^#[0-9a-f]{6}$/i.test(p.accent)?p.accent:'#5b3df5'
const head=FONT[p.font==='auto'?DEF[p.theme]:p.font],body=p.font==='auto'?FONT.sans:head
const link=(h,l)=>safe(h)?`<a href="${esc(safe(h))}" target="_blank" rel="noopener">${l}</a>`:''
const work=p.projects.map((x,i)=>`<article><div class="art a${i%3}">${x.image?`<img src="${esc(x.image)}" alt="${esc(x.title)}">`:'<i></i><b></b>'}</div><div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><ul>${x.tags.split(',').filter(t=>t.trim()).map(t=>`<li>${esc(t.trim())}</li>`).join('')}</ul>${link(x.url,'View project')}</div></article>`).join('')
const hist=(t,l)=>l.length?`<section class="hist"><h2>${t}</h2><div>${l.map(x=>`<div class="row"><h3>${esc(x.title)}</h3><p>${esc(x.place)}, ${esc(x.period)}</p><p>${esc(x.text)}</p></div>`).join('')}</div></section>`:''
const css=`*{box-sizing:border-box;margin:0}body{background:${bg};color:${fg};font:16px/1.65 ${body}}main{max-width:1120px;margin:auto;padding:0 6vw}
h1,h2,h3{font-family:${head};line-height:1.08;text-wrap:balance}h1{font-size:clamp(44px,8vw,96px);letter-spacing:-.035em}h2{font-size:30px;margin-bottom:28px}h3{font-size:24px}
a{color:inherit;text-underline-offset:4px;text-decoration-color:${a}}header{padding:96px 0;display:grid;gap:20px}.role{font-size:22px}.bio{max-width:52ch;font-size:18px}.me{width:112px;height:112px;object-fit:cover;border-radius:50%}
nav,ul{display:flex;flex-wrap:wrap;gap:16px;padding:0;list-style:none}ul{gap:8px;margin:14px 0}li{border:1px solid ${fg}33;padding:2px 10px;border-radius:99px;font-size:13px}
section{padding:56px 0;border-top:1px solid ${fg}26}.work{display:grid;gap:56px}.grid{grid-template-columns:1fr 1fr}.list article{display:grid;grid-template-columns:2fr 3fr;gap:32px}
.art{position:relative;overflow:hidden;aspect-ratio:4/3;background:${a};margin-bottom:18px}.art img{width:100%;height:100%;object-fit:cover}.art i,.art b{position:absolute}
.a0 i{width:70%;height:90%;left:15%;top:28%;background:${bg};border-radius:14px;transform:rotate(-7deg);box-shadow:0 20px 40px #0004}.a0 b{width:32%;aspect-ratio:1;right:8%;top:10%;border-radius:50%;background:${fg}}
.a1{background:#e8c9a8}.a1 i{inset:0 45% 0 0;background:#23304f}.a1 b{width:56%;aspect-ratio:1;left:22%;top:14%;border-radius:50%;background:${a}}
.a2{background:#1f2a27}.a2 i{left:12%;top:18%;width:48%;height:100%;background:#eee6d6;border-radius:999px 999px 0 0}.a2 b{left:48%;top:38%;width:40%;height:100%;background:${a}}
.hist,.skills{display:grid;grid-template-columns:1fr 2fr;gap:24px}.row{margin-bottom:28px}footer{padding:80px 0;font:600 clamp(28px,5vw,56px)/1.2 ${head};overflow-wrap:anywhere}
.editorial header{grid-template-columns:3fr 2fr;align-items:end;border-bottom:6px double ${fg}}.editorial h1{grid-column:1/-1;font-weight:400;font-size:clamp(56px,13vw,160px);line-height:.95}.editorial .me{width:100%;height:auto;aspect-ratio:4/5;border-radius:999px 999px 0 0}
.editorial .grid article:first-child{grid-column:1/-1;display:grid;grid-template-columns:3fr 2fr;gap:32px;align-items:end}.editorial .grid article:nth-child(3){margin-top:80px}.editorial h3{font-size:34px;font-weight:400}
.bold main{max-width:1320px}.bold header{min-height:620px;align-content:end}.bold h1{font-size:clamp(64px,16vw,200px);line-height:.86}.bold .role{background:${a};color:#141318;padding:6px 16px;justify-self:start;transform:rotate(-2deg)}.bold .art{aspect-ratio:16/9;border-radius:24px}.bold h3{font-size:clamp(32px,5vw,64px)}.bold h2{font-size:56px}
@media(max-width:700px){header{padding:56px 0}.editorial header,.editorial .grid article:first-child,.grid,.list article,.hist,.skills{grid-template-columns:1fr}.editorial .grid article:nth-child(3){margin:0}.bold header{min-height:460px}}`
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(u.name)} | Portfolio</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;600;800&family=Space+Grotesk:wght@400;700&display=swap"><style>${css}</style></head><body class="${p.theme}"><main>
<header><h1>${esc(u.name)}</h1>${u.image?`<img class="me" src="${esc(u.image)}" alt="${esc(u.name)}">`:''}<p class="role">${esc(u.title)}</p><p class="bio">${esc(u.bio)}</p><p>${esc(u.location)}</p><nav>${link(u.github,'GitHub')}${link(u.linkedin,'LinkedIn')}${link(u.website,'Website')}</nav></header>
${p.projects.length?`<section><h2>Selected work</h2><div class="work ${p.layout}">${work}</div></section>`:''}${hist('Experience',p.experience)}${hist('Education',p.education)}
${p.skills.length?`<section class="skills"><h2>Skills</h2><ul>${p.skills.map(s=>`<li>${esc(s.title)}</li>`).join('')}</ul></section>`:''}
${u.email?`<footer><a href="mailto:${esc(u.email)}">${esc(u.email)}</a></footer>`:''}</main></body></html>`}
