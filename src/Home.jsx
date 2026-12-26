import {useState,useMemo,useRef,useEffect} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {Plus,Copy,Trash2,Layers,Eye,Download} from 'lucide-react'
import {THEMES,sample,load,save,uid} from './store'
import {render} from './portfolio'
export function Frame({data,width=1200,label}){const box=useRef(),[w,setW]=useState(400),[h,setH]=useState(300)
useEffect(()=>{const o=new ResizeObserver(([e])=>{setW(e.contentRect.width);setH(e.contentRect.height)});o.observe(box.current);return()=>o.disconnect()},[])
const s=Math.min(1,w/width),html=useMemo(()=>render(data),[data])
return <div className="frame" ref={box}><iframe title={label} tabIndex={-1} srcDoc={html} style={{width,height:h/s,transform:`scale(${s})`}}/></div>}
const SAMPLES=Object.fromEntries(Object.keys(THEMES).map(k=>[k,sample(k)]))
const Nav=()=> <nav className="nav"><Link to="/" className="logo"><span/>Canvasfolio</Link><Link className="btn" to="/dashboard">Open studio</Link></nav>
function useCreate(){const go=useNavigate(),[error,setError]=useState('')
return [theme=>{const p=sample(theme);save([p,...load()])?go('/edit/'+p.id):setError('Browser storage is full or blocked. Delete a portfolio or an image and retry.')},error]}
function Templates({create}){return <div className="templates">{Object.entries(THEMES).map(([k,t])=><figure key={k}><Frame data={SAMPLES[k]} label={t.name+' template'}/><figcaption><div><h3>{t.name}</h3><p>{t.note}</p></div><button className="btn ghost" onClick={()=>create(k)}>Use {t.name}</button></figcaption></figure>)}</div>}
export function Landing(){const [create,error]=useCreate(),[t,setT]=useState('editorial')
return <><Nav/><main>
<section className="hero wrap"><h1>Your work deserves better than a template.</h1><div><p>Build a portfolio with a real point of view. Edit beside a live preview, then download it as a single HTML file.</p><button className="btn" onClick={()=>create(t)}>Start with {THEMES[t].name}</button>{error&&<p role="alert">{error}</p>}</div></section>
<section className="stage wrap"><div className="seg">{Object.keys(THEMES).map(k=><button key={k} aria-pressed={t===k} onClick={()=>setT(k)}>{THEMES[k].name}</button>)}</div><Frame data={SAMPLES[t]} label="Example portfolio"/></section>
<section className="wrap"><h2>Three ways to be seen</h2><Templates create={create}/></section>
<section className="wrap features">{[[Layers,'Shape the content','Profile, projects, experience and skills, in the order you choose.'],[Eye,'See every screen','Check desktop, tablet and phone widths as you type.'],[Download,'Take it anywhere','Export one HTML file and host it where you like.']].map(([I,h,p])=><div key={h}><I/><h3>{h}</h3><p>{p}</p></div>)}</section>
<section className="cta"><h2>Put your best work up front.</h2><Link className="btn" to="/dashboard">Open studio</Link></section>
</main><footer className="foot wrap"><span className="logo">Canvasfolio</span><p>Your portfolio stays in your browser.</p></footer></>}
export function Dashboard(){const [create,error]=useCreate(),[list,setList]=useState(load),[doomed,setDoomed]=useState(null),dialog=useRef()
const commit=next=>{if(save(next))setList(next);else alert('Browser storage is full. Delete a portfolio first.')}
useEffect(()=>{doomed?dialog.current.showModal():dialog.current.close()},[doomed])
return <><Nav/><main className="wrap dash"><header><h1>Your studio</h1><button className="btn" onClick={()=>create('minimal')}><Plus size={16}/>New portfolio</button></header>{error&&<p role="alert">{error}</p>}
<h2>Recently edited</h2>{list.length?<div className="templates">{[...list].sort((a,b)=>b.updated-a.updated).map(p=><figure key={p.id}><Link to={'/edit/'+p.id} aria-label={'Edit '+p.profile.name}><Frame data={p} label={p.profile.name}/></Link><figcaption><div><h3>{p.profile.name||'Untitled'}</h3><p>{p.status}, edited {new Date(p.updated).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}</p></div><div><button className="icon" aria-label="Duplicate" onClick={()=>commit([{...p,id:uid(),status:'Draft',updated:Date.now()},...list])}><Copy size={16}/></button><button className="icon" aria-label="Delete" onClick={()=>setDoomed(p)}><Trash2 size={16}/></button></div></figcaption></figure>)}</div>:<div className="empty"><h3>Your first canvas is waiting</h3><p>Pick a template below. It comes with sample content you can replace.</p></div>}
<h2>Start from a template</h2><Templates create={create}/>
<dialog ref={dialog} onClose={()=>setDoomed(null)}><h3>Delete {doomed?.profile.name}’s portfolio?</h3><p>This cannot be undone.</p><button className="btn ghost" onClick={()=>setDoomed(null)}>Keep it</button> <button className="btn" onClick={()=>{commit(list.filter(x=>x.id!==doomed.id));setDoomed(null)}}>Delete</button></dialog></main></>}
