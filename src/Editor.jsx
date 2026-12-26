import {useState,useEffect,useRef,useMemo} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowLeft,Monitor,Tablet,Smartphone,Download,ArrowUp,ArrowDown,Trash2,Plus,User,Folder,Briefcase,Palette} from 'lucide-react'
import {THEMES,load,save,uid,readImage} from './store'
import {render} from './portfolio'
const TABS={Profile:User,Projects:Folder,Experience:Briefcase,Appearance:Palette}
const DEVICES=[['Desktop',Monitor,1200],['Tablet',Tablet,768],['Mobile',Smartphone,390]]
function Field({label,value,onChange,area,type='text'}){const T=area?'textarea':'input';return <label>{label}<T type={area?undefined:type} value={value} rows={area?3:undefined} onChange={e=>onChange(e.target.value)}/></label>}
function Upload({label,value,onChange}){const [err,setErr]=useState('');return <div className="upload"><label>{label} (max 600 KB)<input type="file" accept="image/*" onChange={async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{onChange(await readImage(f));setErr('')}catch(x){setErr(x)}}}/></label>{value&&<><img src={value} alt=""/><button className="link" onClick={()=>onChange('')}>Remove image</button></>}{err&&<p role="alert">{err}</p>}</div>}
function Items({title,list,fields,onChange}){const set=(i,v)=>onChange(list.map((x,j)=>j===i?{...x,...v}:x))
const move=(i,d)=>{const n=[...list];[n[i],n[i+d]]=[n[i+d],n[i]];onChange(n)}
return <section><h3>{title}</h3>{list.map((x,i)=><details key={x.id} open={!x.title}><summary>{x.title||'Untitled'}</summary>
{fields.map(([k,l,area])=><Field key={k} label={l} area={area} value={x[k]||''} onChange={v=>set(i,{[k]:v})}/>)}
{title==='Projects'&&<Upload label="Project image" value={x.image} onChange={image=>set(i,{image})}/>}
<div className="row"><button className="icon" aria-label="Move up" disabled={!i} onClick={()=>move(i,-1)}><ArrowUp size={15}/></button><button className="icon" aria-label="Move down" disabled={i===list.length-1} onClick={()=>move(i,1)}><ArrowDown size={15}/></button><button className="link" onClick={()=>confirm('Delete this item?')&&onChange(list.filter(y=>y.id!==x.id))}><Trash2 size={14}/>Delete</button></div></details>)}
<button className="btn ghost" onClick={()=>onChange([...list,{id:uid(),title:'',...Object.fromEntries(fields.slice(1).map(f=>[f[0],''])),image:''}])}><Plus size={15}/>Add to {title.toLowerCase()}</button></section>}
export default function Editor(){const {id}=useParams(),[p,setP]=useState(()=>load().find(x=>x.id===id)),[tab,setTab]=useState('Profile'),[dev,setDev]=useState(0),[ok,setOk]=useState(true),[w,setW]=useState(800),[h,setH]=useState(600),stage=useRef(),frame=useRef()
useEffect(()=>{if(p)setOk(save(load().map(x=>x.id===p.id?p:x)))},[p])
useEffect(()=>{if(!stage.current)return;const o=new ResizeObserver(([e])=>{setW(e.contentRect.width);setH(e.contentRect.height)});o.observe(stage.current);return()=>o.disconnect()},[])
const html=useMemo(()=>p?render(p):'',[p])
useEffect(()=>{const f=frame.current;if(!f)return;const y=f.contentWindow.scrollY,d=f.contentDocument;d.open();d.write(html);d.close();f.contentWindow.scrollTo(0,y)},[html])
if(!p)return <main className="wrap"><h1>Portfolio not found</h1><Link className="btn" to="/dashboard">Back to studio</Link></main>
const up=v=>setP(o=>({...o,...v,status:'Draft',updated:Date.now()})),prof=(k,v)=>up({profile:{...p.profile,[k]:v}})
const download=()=>{const url=URL.createObjectURL(new Blob([html],{type:'text/html'})),a=document.createElement('a');a.href=url;a.download=(p.profile.name.trim().replace(/\W+/g,'-').toLowerCase()||'portfolio')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setP({...p,status:'Exported'})}
const width=DEVICES[dev][2],s=Math.min(1,w/width)
const select=(label,key,opts)=><label>{label}<select value={p[key]} onChange={e=>up({[key]:e.target.value})}>{opts.map(o=><option key={o}>{o}</option>)}</select></label>
return <div className="editor"><header className="bar"><Link to="/dashboard"><ArrowLeft size={16}/>Studio</Link><span role="status">{ok?'Saved in this browser':'Not saved: storage full. Remove an image.'}</span>
<div className="seg">{DEVICES.map(([n,I],i)=><button key={n} aria-label={n} aria-pressed={dev===i} onClick={()=>setDev(i)}><I size={16}/></button>)}</div><button className="btn" onClick={download}><Download size={15}/>Export HTML</button></header>
<aside><div className="tabs">{Object.entries(TABS).map(([n,I])=><button key={n} aria-pressed={tab===n} onClick={()=>setTab(n)}><I size={18}/>{n}</button>)}</div><div className="panel" key={tab}>
{tab==='Profile'&&<>{[['name','Name'],['title','Professional title'],['bio','Short biography',1],['email','Email'],['location','Location'],['github','GitHub URL'],['linkedin','LinkedIn URL'],['website','Website URL']].map(([k,l,a])=><Field key={k} label={l} area={a} value={p.profile[k]} onChange={v=>prof(k,v)}/>)}<Upload label="Profile image" value={p.profile.image} onChange={v=>prof('image',v)}/></>}
{tab==='Projects'&&<Items title="Projects" list={p.projects} onChange={projects=>up({projects})} fields={[['title','Title'],['description','Description',1],['tags','Technology tags, comma separated'],['url','Project URL']]}/>}
{tab==='Experience'&&<>{[['experience','Experience'],['education','Education']].map(([k,t])=><Items key={k} title={t} list={p[k]} onChange={v=>up({[k]:v})} fields={[['title','Role or degree'],['place','Organisation'],['period','Dates'],['text','Details',1]]}/>)}<Items title="Skills" list={p.skills} onChange={skills=>up({skills})} fields={[['title','Skill']]}/></>}
{tab==='Appearance'&&<><div className="themes">{Object.entries(THEMES).map(([k,t])=><button key={k} aria-pressed={p.theme===k} onClick={()=>up({theme:k,accent:t.accent,bg:t.bg,layout:t.layout})}><b>{t.name}</b><small>{t.note}</small></button>)}</div>
{select('Typography','font',['auto','serif','sans','grotesk'])}{select('Project layout','layout',['list','grid','stack'])}{select('Background','bg',['paper','white','mist','night'])}<label>Accent color<input type="color" value={p.accent} onChange={e=>up({accent:e.target.value})}/></label></>}
</div></aside>
<main ref={stage}><div style={{width:width*s,height:h,margin:'auto'}}><iframe ref={frame} title="Live preview" sandbox="allow-same-origin allow-popups" style={{width,height:h/s,transform:`scale(${s})`}}/></div></main></div>}
