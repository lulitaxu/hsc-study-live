import {materials as fallback} from './data';
export const supabaseConfigured=()=>Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY);
async function sb(path:string,init:RequestInit={}){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key) return null;
 const r=await fetch(`${url}/rest/v1/${path}`,{...init,headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'return=representation',...(init.headers||{})},cache:'no-store'});
 if(!r.ok) throw new Error(`Supabase ${r.status}`);
 return r.status===204?null:r.json();
}
export async function getMaterials(){
 if(!supabaseConfigured()) return {source:'fallback',items:fallback};
 try{const rows=await sb('materials?select=title,url,type,note&order=created_at.desc&limit=100');return {source:'supabase',items:[...(rows||[]),...fallback]}}catch{return {source:'fallback-error',items:fallback}}
}
export async function addMaterial(item:{title:string;url:string;type:string;note:string}){
 if(!supabaseConfigured()) return null;
 return sb('materials',{method:'POST',body:JSON.stringify(item)});
}
export async function saveProgress(deviceId:string,progress:unknown){
 if(!supabaseConfigured()) return false;
 await sb('progress',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({device_id:deviceId,progress,updated_at:new Date().toISOString()})});
 return true;
}
export async function getProgress(deviceId:string){
 if(!supabaseConfigured()) return null;
 const rows=await sb(`progress?device_id=eq.${encodeURIComponent(deviceId)}&select=progress,updated_at`);
 return rows?.[0]||null;
}
