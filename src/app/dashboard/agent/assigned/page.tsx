import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default async function AssignedTicketsPage() {
  const session = await getSession();
  const tickets = await db.ticket.findMany({
    where: { assigneeId: session?.userId },
    include: { creator: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Assigned Queue</h1>
        <p className="text-gray-500">Tickets dispatched directly to your workflow queue.</p>
      </div>

      <div className="grid gap-4">
        {tickets.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-gray-500">
              No support tickets are assigned to you directly.
            </CardContent>
          </Card>
        ) : (
          tickets.map((t) => (
            <Card key={t.id}>
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">{t.title}</h3>
                  <p className="text-xs text-gray-500">From customer: {t.creator.email}</p>
                </div>
                <Link href={`/dashboard/agent/tickets/${t.id}`} className="px-4 py-2 border rounded hover:bg-gray-50 text-sm font-medium">
                  Respond
                </Link>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
