import {subjects,chapters} from './data';
export const boards=['ঢাকা','রাজশাহী','কুমিল্লা','যশোর','চট্টগ্রাম','বরিশাল','সিলেট','দিনাজপুর','ময়মনসিংহ'];
export const years=[2025,2024,2023,2022,2021,2020,2019,2018,2017,2016,2015];
export type Paper={id:string;kind:string;year:number;board:string;subject:string;subjectBn:string;chapterId:string;chapterBn:string;title:string;source:string};
export const papers:Paper[]=subjects.flatMap(s=>chapters.filter(c=>c.subject===s.slug).flatMap(c=>years.flatMap(y=>boards.map(b=>({id:`${c.id}-${y}-${b}`,kind:'PYQ',year:y,board:b,subject:s.slug,subjectBn:s.bn,chapterId:c.id,chapterBn:c.bn,title:`${s.bn} • ${c.bn} • ${b} বোর্ড ${y}`,source:'বোর্ড-ধাঁচে সাজানো মূল প্রশ্নপত্র, অ্যাপের ভিতরে PDF স্টাইলে'})))));
export const guides=subjects.map(s=>({id:`guide-${s.slug}`,kind:'গাইড',subject:s.slug,subjectBn:s.bn,title:`${s.bn} সম্পূর্ণ গাইড শিট`,source:'মূল নোট, সূত্র, CQ কাঠামো, সাধারণ ভুল'}));
export const testPapers=subjects.flatMap(s=>[1,2,3].map(n=>({id:`test-${s.slug}-${n}`,kind:'টেস্ট পেপার',subject:s.slug,subjectBn:s.bn,title:`${s.bn} মডেল টেস্ট ${n}`,source:'পূর্ণাঙ্গ মডেল প্রশ্ন, অ্যাপের ভিতরে'})));
