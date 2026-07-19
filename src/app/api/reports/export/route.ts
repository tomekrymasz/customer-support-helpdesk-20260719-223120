import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await getSession();

  // Authentication & authorization filter
  if (!session || (session.role !== 'AGENT' && session.role !== 'ADMIN')) {
    return new NextResponse('Unauthorized access', { status: 403 });
  }

  const tickets = await db.ticket.findMany({
    include: {
      creator: true,
      organization: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  // Safe CSV composition
  const headers = ['Ticket ID', 'Title', 'Status', 'Priority', 'Customer Email', 'Organization', 'Created At'];
  const rows = tickets.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    t.status,
    t.priority,
    t.creator.email,
    t.organization?.name || 'Self',
    t.createdAt.toISOString(),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  return new NextResponse(csvContent, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="omnidesk-ticket-export.csv"',
    },
  });
}
