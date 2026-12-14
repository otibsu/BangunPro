import {architectureValid} from './architecture.js';
import {validPlanning} from './planning.js';
import {furnitureValid,finishes,catalog} from './designer.js';
const KEY='bangunpro.projects.v1';
let observed=null,blocked=false,reason='';
export function load(){blocked=false;reason='';try{observed=localStorage.getItem(KEY);if(observed===null)return null;const data=JSON.parse(observed);if(!data||!Array.isArray(data.projects)||!data.projects.length||!data.projects.every(importValid)||new Set(data.projects.map(p=>p.id)).size!==data.projects.length)throw Error('Data lokal tidak valid.');return data;}catch{blocked=true;reason='Data lokal tidak dapat dibaca. Cadangkan data mentah sebelum pemulihan.';return null;}}
export const storageStatus=()=>({blocked,reason});
export const rawStorage=()=>localStorage.getItem(KEY);
export function save(data){if(blocked)throw Error(reason);if(localStorage.getItem(KEY)!==observed)throw Error('Data berubah di tab lain. Ekspor cadangan lalu muat ulang.');const next=JSON.stringify(data);localStorage.setItem(KEY,next);observed=next;}
// Only invoked following an explicit recovery confirmation; preserve raw data first.
export function recover(data){if(!blocked)throw Error('Pemulihan khusus hanya tersedia jika penyimpanan rusak.');const current=localStorage.getItem(KEY);if(current!==observed)throw Error('Data berubah di tab lain. Muat ulang dahulu.');if(current!==null)localStorage.setItem(KEY+'.recovery',current);const next=JSON.stringify(data);localStorage.setItem(KEY,next);observed=next;blocked=false;reason='';}

export function download(name,content,type='application/json'){const url=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
export const csv=rows=>'\uFEFF'+rows.map(row=>row.map(v=>'"'+(typeof v==='string'&&/^[=+@\-\t\r]/.test(v)?"'"+v:String(v??'')).replaceAll('"','""')+'"').join(';')).join('\r\n');
const safeResource=m=>m&&typeof m.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(m.id)&&typeof m.name==='string'&&typeof m.unit==='string'&&(m.kind===undefined||['material','labor','equipment'].includes(m.kind))&&(m.pack==null||Number.isFinite(m.pack)&&m.pack>0)&&(m.price===null||Number.isFinite(m.price)&&m.price>=0);
const safeProfiles=p=>p.priceProfiles===undefined||Array.isArray(p.priceProfiles)&&p.priceProfiles.every(pr=>pr&&typeof pr.name==='string'&&typeof pr.region==='string'&&typeof pr.date==='string'&&Array.isArray(pr.prices)&&pr.prices.every(safeResource));
function legacyValid(p){try{return p&&validPlanning(p)&&safeProfiles(p)&&p.schema===1&&(!p.roofType||['gable','hip','shed','flat'].includes(p.roofType))&&(!p.furniture||Array.isArray(p.furniture)&&p.furniture.every(f=>f&&typeof f.id==='string'&&furnitureValid(p,f)))&&typeof p.name==='string'&&[p.landW,p.landH].every(n=>Number.isFinite(n)&&n>0&&n<=1000)&&Number.isInteger(p.floors)&&p.floors>=1&&p.floors<=5&&['walls','rooms','prices','recipes','manual','expenses'].every(k=>Array.isArray(p[k]))&&p.walls.every(w=>typeof w.id==='string'&&[w.x1,w.x2,w.y1,w.y2,w.height,w.thickness,w.floor].every(Number.isFinite)&&Array.isArray(w.openings)&&w.openings.every(o=>[o.offset,o.width,o.height,o.sill].every(Number.isFinite)))&&p.rooms.every(r=>typeof r.id==='string'&&[r.x,r.y,r.w,r.h,r.floor].every(Number.isFinite))&&p.prices.every(safeResource)&&new Set(p.prices.map(m=>m.id)).size===p.prices.length&&p.recipes.every(r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&typeof r.unit==='string'&&r.coeff&&Object.keys(r.coeff).every(k=>/^[a-zA-Z0-9_-]{1,100}$/.test(k))&&Object.values(r.coeff).every(c=>Number.isFinite(c)&&c>=0))&&p.manual.every(m=>Number.isFinite(m.volume)&&m.volume>=0&&(m.unitPrice===null||Number.isFinite(m.unitPrice)&&m.unitPrice>=0))&&p.expenses.every(e=>Number.isFinite(e.amount)&&e.amount>=0)&&[p.budget,p.overhead,p.reserve,p.roofPitch,p.roofOverhang].every(Number.isFinite);}catch{return false;}}

const idOK=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(s)&&!['__proto__','constructor','prototype'].includes(s);
const textOK=(s,max=500)=>typeof s==='string'&&s.length<=max;
const finite=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
const unique=items=>items.every(x=>x&&idOK(x.id))&&new Set(items.map(x=>x.id)).size===items.length;
export function importValid(p){try{
 if(!p||!['walls','rooms','prices','recipes','manual','expenses'].every(k=>Array.isArray(p[k])&&p[k].length<=5000))return false;
 if(p.walls.length>600||p.rooms.length>600||p.walls.some(w=>!w||!Array.isArray(w.openings)||w.openings.length>40)||p.furniture?.length>1000||p.priceProfiles?.length>100)return false;
 if(!architectureValid(p)||!legacyValid(p)||!idOK(p.id)||!textOK(p.name,200)||!textOK(p.location??'',500))return false;
 if(![p.walls,p.rooms,p.prices,p.recipes,p.manual,p.expenses,p.furniture||[]].every(unique))return false;
 const floor=f=>Number.isInteger(f)&&f>=0&&f<p.floors;
 const inside=(x,y)=>finite(x,-1e-7,p.landW+1e-7)&&finite(y,-1e-7,p.landH+1e-7);
 if(!p.rooms.every(r=>floor(r.floor)&&textOK(r.name,200)&&finite(r.w,.00001,p.landW)&&finite(r.h,.00001,p.landH)&&inside(r.x,r.y)&&inside(r.x+r.w,r.y+r.h)&&(!r.color||Object.hasOwn(finishes,r.color))))return false;
 if(!p.walls.every(w=>floor(w.floor)&&inside(w.x1,w.y1)&&inside(w.x2,w.y2)&&finite(w.height,.00001,10)&&finite(w.thickness,.00001,1)&&Math.hypot(w.x2-w.x1,w.y2-w.y1)>.00001&&unique(w.openings)&&w.openings.every(o=>['door','window'].includes(o.type)&&finite(o.width,.00001,1000)&&finite(o.height,.00001,10)&&finite(o.sill,0,10)&&finite(o.offset,0,Math.hypot(w.x2-w.x1,w.y2-w.y1)))))return false;
 if(!(p.furniture||[]).every(f=>Object.hasOwn(catalog,f.type)))return false;
 if(!p.manual.every(m=>textOK(m.name)&&textOK(m.unit,100)&&textOK(m.category??'')&&(!m.recipeId||idOK(m.recipeId))))return false;
 if(!finite(p.budget,0,1e12)||!finite(p.overhead,0,1000)||!finite(p.reserve,0,1000)||!finite(p.roofPitch,0,60)||!finite(p.roofOverhang,0,2))return false;
 return true;
 }catch{return false;}}
