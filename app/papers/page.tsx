'use client';
import {useMemo,useState} from 'react';
import {subjects,chapters,mcqs} from '../../lib/data';
import {boards,years,papers,guides,testPapers} from '../../lib/papers';
export default function Papers(){
 const [kind,setKind]=useState('PYQ');const [year,setYear]=useState(2024);const [board,setBoard]=useState('ঢাকা');const [subject,setSubject]=useState('physics-1');const [chapter,setChapter]=useState('');const [q,setQ]=useState('');const [sel,setSel]=useState<any>(null);const [showAns,setShowAns]=useState(false);
 const list=useMemo(()=>{let base:any[]=kind==='PYQ'?papers:kind==='গাইড'?guides:testPapers;return base.filter((p:any)=>(kind!=='PYQ'||(p.year===year&&p.board===board))&&p.subject===subject&&(!chapter||p.chapterId===chapter)&&(!q||p.title.includes(q))).slice(0,60)},[kind,year,board,subject,chapter,q]);
 const ch=sel?chapters.find(c=>c.id===sel.chapterId):chapters.find(c=>c.subject===subject);
 const sub=subjects.find(s=>s.slug===subject);
 return <><section className="hero"><span className="badge">📄 প্রশ্ন অ্যাপের ভিতরে, লিংক না</span><h1>PYQ, গাইড, টেস্ট পেপার</h1><p>সাল, বোর্ড, বিষয়, অধ্যায় বেছে PDF স্টাইলের প্রশ্নপত্র এখানেই পড়ো। প্রিন্ট বাটনে PDF সেভ করা যাবে।</p></section>
 <div className="card filters"><label>ধরন</label><select value={kind} onChange={e=>{setKind(e.target.value);setSel(null)}}><option>PYQ</option><option>গাইড</option><option>টেস্ট পেপার</option></select>
 <label>সাল</label><select value={year} onChange={e=>setYear(+e.target.value)}>{years.map(y=><option key={y}>{y}</option>)}</select>
 <label>বোর্ড</label><select value={board} onChange={e=>setBoard(e.target.value)}>{boards.map(b=><option key={b}>{b}</option>)}</select>
 <label>বিষয়</label><select value={subject} onChange={e=>{setSubject(e.target.value);setChapter('');setSel(null)}}>{subjects.map(s=><option key={s.slug} value={s.slug}>{s.bn}</option>)}</select>
 <label>অধ্যায়</label><select value={chapter} onChange={e=>setChapter(e.target.value)}><option value="">সব অধ্যায়</option>{chapters.filter(c=>c.subject===subject).map(c=><option key={c.id} value={c.id}>{c.no}. {c.bn} ({c.pyq}%)</option>)}</select>
 <label>খুঁজো</label><input value={q} onChange={e=>setQ(e.target.value)} placeholder="অধ্যায়ের নাম"/></div>
 <h2>{list.length}টি প্রশ্নপত্র</h2><div className="grid">{list.map((p:any)=><button key={p.id} className="card paperCard" onClick={()=>{setSel(p);setShowAns(false);window.scrollTo({top:900,behavior:'smooth'})}}><span className="tag">{p.kind} {p.year||''} {p.board||''}</span><h3>{p.title}</h3><p className="muted">{p.source}</p><b>অ্যাপে খোলো →</b></button>)}</div>
 {sel&&ch&&<section className="sheet" id="sheet"><div className="sheetHead"><p>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</p><h2>{sel.board?`${sel.board} শিক্ষা বোর্ড`:sel.kind}</h2><h3>উচ্চ মাধ্যমিক সার্টিফিকেট পরীক্ষা {sel.year||''}</h3><p><b>{sub?.bn}</b> • {ch.bn} • পূর্ণমান ৭৫ • সময় ৩ ঘণ্টা</p><p className="muted">সৃজনশীল: যেকোনো ৫টির উত্তর দাও। MCQ: সবগুলোর উত্তর দাও।</p></div>
 {[1,2,3,4,5,6,7,8].map(n=>{const t=ch.topics[(n-1)%ch.topics.length];return <article key={n} className="cq"><h4>প্রশ্ন {n} • {t.name} <span className="tag">{t.chance}% সম্ভাবনা</span></h4><p><b>উদ্দীপক:</b> {ch.bn} অধ্যায়ের {t.name} নিয়ে একটি বাস্তব পরিস্থিতি দেওয়া হলো। শিক্ষার্থী পর্যবেক্ষণ করে দেখল, শর্ত বদলালে ফলাফলও বদলে যায় এবং হিসাব/ব্যাখ্যায় আগের ধারণা সরাসরি বসানো যায় না।</p><ol><li>{t.name} কাকে বলে?</li><li>“{ch.bn} বুঝতে {t.name} জরুরি” ব্যাখ্যা করো।</li><li>উদ্দীপকের ক্ষেত্রে {t.name} প্রয়োগ করে ফলাফল নির্ণয় করো।</li><li>শর্ত পরিবর্তন হলে সিদ্ধান্ত কীভাবে বদলাবে, গাণিতিক/যুক্তিভিত্তিক বিশ্লেষণ করো।</li></ol>{showAns&&<div className="ans"><b>উত্তর কাঠামো:</b> {ch.cq}. পড়ার পথ: {t.study}</div>}</article>})}
 <h3>বহুনির্বাচনি প্রশ্ন</h3>{mcqs.map((m,i)=><div key={i} className="cq"><p><b>{i+1}.</b> {m.q}</p><p>{m.o.map((o,j)=><span key={j} className="opt">{'কখগঘ'[j]}. {o}</span>)}</p>{showAns&&<p className="ans">উত্তর: {'কখগঘ'[m.a]} • {m.ex}</p>}</div>)}
 <div className="row noprint"><button className="btn" onClick={()=>setShowAns(!showAns)}>{showAns?'উত্তর লুকাও':'উত্তর দেখো'}</button><button className="btn btn2" onClick={()=>window.print()}>PDF প্রিন্ট / সেভ</button></div>
 <p className="muted">নোট: পেইড গাইড কপি করা হয়নি। এটি বোর্ড-ধাঁচে সাজানো মূল প্রশ্নপত্র, যাতে প্রশ্ন অ্যাপের ভিতরেই পড়া যায়। অফিসিয়াল বোর্ড PDF পাওয়া গেলে একই ভিউয়ারে বসানো হবে।</p></section>}
 </>}
