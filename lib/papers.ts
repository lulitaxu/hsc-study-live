import {realPapers,realGuides,coverage} from './real-papers';
export const boards=['ঢাকা','রাজশাহী','কুমিল্লা','যশোর','চট্টগ্রাম','বরিশাল','সিলেট','দিনাজপুর','ময়মনসিংহ','সব বোর্ড'];
export const years=[2026,2025,2024,2023,2022,2019,2018];
export const papers=realPapers;
export const guides=realGuides.filter(g=>g.kind==='গাইড');
export const testPapers=realGuides.filter(g=>g.kind!=='গাইড');
export {coverage};
