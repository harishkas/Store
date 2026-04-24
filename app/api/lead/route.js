import { promises as fs } from 'fs';
import path from 'path';

const REQUIRED_FIELDS = ['name', 'phone', 'location', 'service', 'message'];

export async function POST(req) {
  try {
    const payload = await req.json();

    for (const key of REQUIRED_FIELDS) {
      if (!payload?.[key]?.toString().trim()) {
        return Response.json({ error: `${key} is required` }, { status: 400 });
      }
    }

    if (!/^\d{10}$/.test(payload.phone.trim())) {
      return Response.json({ error: 'Phone must be 10 digits' }, { status: 400 });
    }

    const lead = {
      ...payload,
      phone: payload.phone.trim(),
      createdAt: new Date().toISOString(),
      source: 'website-enquiry-form'
    };

    const filePath = path.join('/tmp', 'waterproofing-leads.json');
    let leads = [];

    try {
      const current = await fs.readFile(filePath, 'utf8');
      leads = JSON.parse(current);
      if (!Array.isArray(leads)) leads = [];
    } catch {
      leads = [];
    }

    leads.push(lead);
    await fs.writeFile(filePath, JSON.stringify(leads, null, 2), 'utf8');

    console.log('[lead-received]', lead);
    return Response.json({ success: true, message: 'Lead captured' }, { status: 200 });
  } catch (error) {
    console.error('[lead-error]', error);
    return Response.json({ error: 'Unable to process enquiry' }, { status: 500 });
  }
}
