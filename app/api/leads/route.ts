import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const leadsFilePath = path.join(process.cwd(), 'data', 'leads.json');

type LeadPayload = {
  name: string;
  phone: string;
  location: string;
  service: string;
  message?: string;
};

function validateLead(payload: LeadPayload) {
  if (!payload.name || payload.name.trim().length < 2) return 'Please enter valid name';
  if (!/^\d{10}$/.test(payload.phone)) return 'Phone should be 10 digits';
  if (!payload.location || payload.location.trim().length < 2) return 'Please enter location';
  if (!payload.service || payload.service.trim().length < 2) return 'Please select required service';
  return null;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadPayload;
  const error = validateLead(payload);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const lead = {
    ...payload,
    createdAt: new Date().toISOString()
  };

  try {
    await fs.mkdir(path.dirname(leadsFilePath), { recursive: true });
    const existingData = await fs.readFile(leadsFilePath, 'utf8').catch(() => '[]');
    const parsed = JSON.parse(existingData);
    parsed.push(lead);
    await fs.writeFile(leadsFilePath, JSON.stringify(parsed, null, 2));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Unable to save lead now. Please call us.' }, { status: 500 });
  }
}
