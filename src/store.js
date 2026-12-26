const KEY='canvasfolio.v1'
export const uid=()=>Math.random().toString(36).slice(2,9)
export const THEMES={minimal:{name:'Minimal',note:'Quiet type, ruled project index',accent:'#2f5d50',bg:'paper',layout:'list'},
editorial:{name:'Editorial',note:'Magazine spreads and serif headlines',accent:'#b0234f',bg:'white',layout:'grid'},
bold:{name:'Bold',note:'Huge type and full-width work',accent:'#c6f24e',bg:'night',layout:'stack'}}
const people={minimal:['Anika Rao','Product designer','I design calm software for people with busy days.'],
editorial:['Mateo Vidal','Art director & illustrator','Identity, print and stories with a point of view.'],
bold:['Noor Haddad','Creative developer','I make the web move, then make it fast.']}
export function sample(theme='minimal'){const [name,title,bio]=people[theme],t=THEMES[theme]
return {id:uid(),theme,updated:Date.now(),status:'Draft',accent:t.accent,bg:t.bg,layout:t.layout,font:'auto',
profile:{name,title,bio,email:'hello@example.com',location:'Vadodara, India',github:'https://github.com',linkedin:'https://linkedin.com',website:'',image:''},
projects:[['Tidewater','A booking app that helps a ferry town plan around the weather.','React, Maps'],['Field Notes','An archive of 400 oral histories, searchable by place.','Design system, CMS'],['Common Table','Brand and ordering site for a neighbourhood kitchen.','Identity, Web']].map(([title,description,tags])=>({id:uid(),title,description,tags,url:'',image:''})),
experience:[{id:uid(),title:'Senior '+title,place:'Studio Meridian',period:'2023 – now',text:'Lead work from first sketch to launch.'}],
education:[{id:uid(),title:'B.Des, Communication Design',place:'National Institute of Design',period:'2017 – 2021',text:''}],
skills:['Research','Interface design','Prototyping','Accessibility'].map(title=>({id:uid(),title}))}}
export function load(){try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch{return []}}
export function save(list){try{localStorage.setItem(KEY,JSON.stringify(list));return true}catch{return false}}
export function readImage(file){return new Promise((ok,no)=>{if(!file.type.startsWith('image/'))return no('Choose an image file.')
if(file.size>600*1024)return no('Image is over 600 KB. Compress it and try again.')
const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no('Could not read that file.');r.readAsDataURL(file)})}
