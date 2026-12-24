import {NextResponse} from 'next/server';import {supabaseConfigured} from '../../../lib/db';import {chapters,subjects} from '../../../lib/data';
export const dynamic='force-dynamic';
export async function GET(){return NextResponse.json({ok:true,subjects:subjects.length,chapters:chapters.length,database:supabaseConfigured()?'supabase':'fallback-local',adminConfigured:Boolean(process.env.ADMIN_TOKEN)})}
