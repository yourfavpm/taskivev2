import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';
export async function GET(req:Request){const preview=await draftMode();preview.disable();const url=new URL(req.url);return NextResponse.redirect(new URL('/',url.origin))}
