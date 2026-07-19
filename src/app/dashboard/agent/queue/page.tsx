import { db } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default async function FilteredQueuePage() {
  const unassigned = await db.ticket.findMany({
    where: { assigneeId: null },
    include: { creator: true },
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Unassigned Queue</h1>
        <p className="text-gray-500">Inspect outstanding queries currently seeking an available agent dispatch.</p>
      </div>

      <div className="grid gap-4">
        {unassigned.length === 0 ? (
          <div className="p-12 text-center bg-white border rounded-lg text-gray-500">
            Great work! All incoming tickets are successfully claimed.
          </div>
        ) : (
          unassigned.map((ticket) => (
            <Card key={ticket.id}>
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{ticket.title}</h3>
                  <p className="text-xs text-gray-500">Requested by: {ticket.creator.email}</p>
                </div>
                <Link href={`/dashboard/agent/tickets/${ticket.id}`} className="px-4 py-2 bg-blue-50 text-blue-600 rounded font-medium text-sm hover:bg-blue-100 transition">
                  Claim Ticket
                </Link>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
