// Architectural geometry only. No structural sizing, load or compliance calculations.
export const elementTypes={footing:{label:'Pondasi balok / telapak (prisma)',color:'#92999a',unit:'m³'},column:{label:'Kolom',color:'#9ca7ae',unit:'m³'},beam:{label:'Balok / sloof',color:'#8799a5',unit:'m³'},stairs:{label:'Tangga lurus (konseptual)',color:'#b89874',unit:'unit'},pipe:{label:'Jalur pipa (skematik)',color:'#377da0',unit:'m'},electric:{label:'Jalur listrik (skematik)',color:'#c38d35',unit:'m'}};
export const facadeColors={original:null,ivory:'#e8e4da',white:'#f4f3ee',grey:'#adb8bd',sand:'#d0b99a',sage:'#a8b6a0'};
const finite=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
export const legacyHeight=(p,f)=>Math.max(3,...p.walls.filter(w=>w.floor===f).map(w=>w.height));
export const floorHeight=(p,f)=>p.architecture?.levels?.[f]?.height??legacyHeight(p,f);
export const slabThickness=(p,f)=>p.architecture?.levels?.[f]?.slab??.18;
export function floorBase(p,f){let y=0;for(let i=0;i<f;i++)y+=floorHeight(p,i)+slabThickness(p,i);return y;}
export const elements=p=>p.architecture?.elements??[];
export function elementValid(p,a){if(!a||!Object.hasOwn(elementTypes,a.type)||typeof a.id!=='string'||!/^[A-Za-z0-9_-]{1,128}$/.test(a.id)||typeof a.name!=='string'||a.name.length>150||!Number.isInteger(a.floor)||a.floor<0||a.floor>=p.floors)return false;
 if(!finite(a.x,0,p.landW)||!finite(a.z,0,p.landH)||!finite(a.w,.01,100)||!finite(a.d,.01,100)||!finite(a.h,.01,20)||!finite(a.offset,-10,20)||!finite(a.angle,-360,360))return false;
 const rad=a.angle*Math.PI/180,dx=(Math.abs(Math.cos(rad))*a.w+Math.abs(Math.sin(rad))*a.d)/2,dz=(Math.abs(Math.sin(rad))*a.w+Math.abs(Math.cos(rad))*a.d)/2;
 if(a.x-dx< -1e-7||a.x+dx>p.landW+1e-7||a.z-dz< -1e-7||a.z+dz>p.landH+1e-7)return false;
 if(a.type==='footing')return a.floor===0&&a.offset+a.h<=1e-7;
 if(a.type==='stairs')return a.floor<p.floors-1&&a.offset===0&&Number.isInteger(a.steps)&&a.steps>=2&&a.steps<=60&&Math.abs(a.h-(floorBase(p,a.floor+1)-floorBase(p,a.floor)))<1e-6;
 return a.offset>=0&&a.offset+a.h<=floorHeight(p,a.floor)+slabThickness(p,a.floor)+1e-7;
}
export function architectureValid(p){try{const a=p.architecture;if(a===undefined)return true;if(!a||!a.levels||typeof a.levels!=='object'||Array.isArray(a.levels)||!Array.isArray(a.elements)||a.elements.length>500||!Object.hasOwn(facadeColors,a.facade??'original'))return false;
 for(const [f,l] of Object.entries(a.levels)){if(!/^[0-4]$/.test(f)||Number(f)>=p.floors||!l||!finite(l.height,.5,10)||!finite(l.slab,.05,1)||p.walls.some(w=>w.floor===Number(f)&&w.height>l.height+1e-7))return false;}
 return a.elements.every(e=>elementValid(p,e))&&new Set(a.elements.map(e=>e.id)).size===a.elements.length;
 }catch{return false;}}
export function architectureIssues(p){return architectureValid(p)?[]:['Data arsitektur tidak sesuai dengan ukuran tanah, elevasi, atau tinggi lantai.'];}
export function ensureArchitecture(p){return p.architecture??={levels:{},elements:[],facade:'original'};}
export function setLevel(p,f,height,slab,adjustWalls=false){if(!Number.isInteger(f)||f<0||f>=p.floors||!finite(height,.5,10)||!finite(slab,.05,1))throw Error('Dimensi lantai tidak valid.');if(adjustWalls){for(const w of p.walls.filter(w=>w.floor===f)){if(w.openings.some(o=>o.sill+o.height>height))throw Error('Bukaan lebih tinggi daripada dinding baru.');}}
 const next=structuredClone(p);ensureArchitecture(next).levels[f]={height,slab};if(adjustWalls)next.walls.filter(w=>w.floor===f).forEach(w=>w.height=height);for(const e of elements(next).filter(e=>e.type==='stairs'))e.h=floorBase(next,e.floor+1)-floorBase(next,e.floor);if(!architectureValid(next))throw Error('Tinggi baru tidak sesuai dinding atau elemen yang ada. Sesuaikan elemen terlebih dahulu.');Object.assign(p,next);}
export function archBoxes(p,opts={}){const boxes=[];if(opts.architecture===false)return boxes;for(const a of elements(p)){if(!elementValid(p,a)||opts.floor>=0&&a.floor!==opts.floor)continue;const base=floorBase(p,a.floor),angle=-a.angle*Math.PI/180,color=elementTypes[a.type].color;if(a.type==='stairs'){const run=a.w/a.steps;for(let i=0;i<a.steps;i++){const local=-a.w/2+(i+.5)*run,h=a.h*(i+1)/a.steps;boxes.push({x:a.x+local*Math.cos(angle),z:a.z-local*Math.sin(angle),y:base+h/2,w:run,h,d:a.d,angle,color});}}else{boxes.push({x:a.x,z:a.z,y:base+a.offset+a.h/2,w:a.w,h:a.h,d:a.d,angle,color});}}return boxes;}
export function elementQuantity(a){const unit=elementTypes[a.type].unit;return {unit,qty:unit==='m³'?a.w*a.d*a.h:unit==='m'?a.w:1};}
export function elementSummary(p){return elements(p).map(a=>({...a,...elementQuantity(a),label:elementTypes[a.type]?.label??a.type}));}
// Rotated box vertices, shared by orthographic drawing and tests.
export function boxVertices(b){const c=Math.cos(b.angle||0),s=Math.sin(b.angle||0);return [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([x,y,z])=>{x*=b.w/2;z*=b.d/2;return [b.x+x*c+z*s,b.y+y*b.h/2,b.z-x*s+z*c];});}
export function elevationFaces(geo,side){const transform=([x,y,z])=>side==='front'?[x,-y,z]:side==='back'?[-x,-y,-z]:side==='left'?[z,-y,-x]:[-z,-y,x];const out=[];const add=(pts,color)=>{const v=pts.map(transform);const area=Math.abs(v.reduce((s,a,i)=>{const b=v[(i+1)%v.length];return s+a[0]*b[1]-b[0]*a[1];},0));if(area>1e-8)out.push({points:v.map(a=>a.slice(0,2)),depth:v.reduce((s,a)=>s+a[2],0)/v.length,color});};for(const b of geo.boxes){const v=boxVertices(b);for(const ids of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]])add(ids.map(i=>v[i]),b.color);}for(const t of geo.triangles)add(t.vertices,t.color);return out.sort((a,b)=>a.depth-b.depth);}
