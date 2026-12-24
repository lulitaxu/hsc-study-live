'use client';
import {useMemo,useState} from 'react';
import {subjects} from '../../lib/data';
import {boards,years,papers,guides,testPapers,coverage} from '../../lib/papers';
export default function Papers(){
 const [kind,setKind]=useState('PYQ');const [year,setYear]=useState(2025);const [board,setBoard]=useState('ঢাকা');const [subject,setSubject]=useState('physics-1');const [q,setQ]=useState('');const [sel,setSel]=useState<any>(null);
 const list=useMemo(()=>{let base:any[]=kind==='PYQ'?papers:kind==='গাইড'?guides:testPapers;return base.filter((p:any)=>(kind!=='PYQ'||(p.year===year&&(p.board===board||String(p.board).includes('All'))))&&p.subject===subject&&(!q||p.title.toLowerCase().includes(q.toLowerCase()))).slice(0,80)},[kind,year,board,subject,q]);
 return <><section className="hero"><span className="badge">আসল বোর্ড প্রশ্ন, {papers.length}টি এন্ট্রি</span><h1>PYQ, গাইড, টেস্ট পেপার</h1><p>সাল, বোর্ড, বিষয় বেছে আসল প্রশ্নপত্র অ্যাপের ভিতরেই পড়ো। অফিসিয়াল বোর্ড PDF আর্কাইভ নেই, তাই যাচাই করা পাবলিক স্ক্যান পেজ এমবেড করা। পেইড গাইড কপি নেই, ফেক বোর্ড-ধাঁচের প্রশ্ন নেই।</p></section>
 <div className="card filters"><label>ধরন</label><select value={kind} onChange={e=>{setKind(e.target.value);setSel(null)}}><option>PYQ</option><option>গাইড</option><option>টেস্ট পেপার</option></select>
 <label>সাল</label><select value={year} onChange={e=>setYear(+e.target.value)}>{years.map(y=><option key={y}>{y}</option>)}</select>
 <label>বোর্ড</label><select value={board} onChange={e=>setBoard(e.target.value)}>{boards.map(b=><option key={b}>{b}</option>)}</select>
 <label>বিষয়</label><select value={subject} onChange={e=>{setSubject(e.target.value);setSel(null)}}>{subjects.map(s=><option key={s.slug} value={s.slug}>{s.bn}</option>)}</select>
 <label>খুঁজো</label><input value={q} onChange={e=>setQ(e.target.value)} placeholder="CQ / MCQ / board"/></div>
 <h2>{list.length}টি পাওয়া গেছে</h2>{list.length===0&&<p className="card">এই সাল/বোর্ড/বিষয়ে যাচাই করা আসল পেপার পাওয়া যায়নি। ২০২০ পরীক্ষা বাতিল, ২০২৪ অনেক বিষয় বাতিল ছিল। অন্য সাল দেখো।</p>}
 <div className="grid">{list.map((p:any)=><button key={p.id} className="card paperCard" onClick={()=>setSel(p)}><span className="tag">{p.kind} {p.year||''} {p.board||''}</span><h3>{p.title}</h3><p className="muted">{p.source} • {p.format}</p><b>অ্যাপে খোলো →</b></button>)}</div>
 {sel&&<section className="sheet"><h2>{sel.title}</h2><p className="muted">সোর্স: {sel.source} • {sel.format} • যাচাই: {sel.verified}</p><p>{sel.notes}</p>
 <iframe title={sel.title} src={sel.url} style={{width:'100%',height:'80vh',border:'1px solid #ddd',borderRadius:12,background:'#fff'}} loading="lazy"/>
 <div className="row"><a className="btn" href={sel.url} target="_blank" rel="noreferrer">ভিউয়ার ব্লক হলে সোর্স খোলো</a><button className="btn btn2" onClick={()=>window.print()}>প্রিন্ট / PDF সেভ</button></div></section>}
 <section className="card"><h2>কভারেজ টেবিল (সৎ হিসাব)</h2><p>মোট PYQ এন্ট্রি {papers.length}, গাইড/টেস্ট {guides.length+testPapers.length}। CQ কম, বেশিরভাগ MCQ স্ক্যান, কারণ ফ্রি যাচাই করা CQ সেট প্রায় নেই।</p>
 <table><thead><tr><th>বিষয়</th><th>সাল</th><th>এন্ট্রি</th></tr></thead><tbody>{coverage.map((c:any,i:number)=><tr key={i}><td>{subjects.find(s=>s.slug===c.subject)?.bn||c.subject}</td><td>{c.year}</td><td>{c.count}</td></tr>)}</tbody></table></section>
 </>}
