import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default async function CustomerDashboard() {
  const session = await getSession();
  const tickets = await db.ticket.findMany({
    where: { creatorId: session?.userId },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Support Tickets</h1>
          <p className="text-gray-500">Track and respond to all support requests for your organization.</p>
        </div>
        <Link href="/dashboard/customer/tickets/new" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow">
          New Support Ticket
        </Link>
      </div>

      <div className="grid gap-4">
        {tickets.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-gray-500">
              No support tickets found. Create your first ticket above!
            </CardContent>
          </Card>
        ) : (
          tickets.map((ticket) => (
            <Card key={ticket.id} className="hover:shadow transition">
              <CardContent className="p-6 flex justify-between items-center">
                <div className="space-y-1">
                  <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold uppercase ${
                    ticket.priority === 'URGENT' ? 'bg-red-100 text-red-800' :
                    ticket.priority === 'HIGH' ? 'bg-amber-100 text-amber-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {ticket.priority} Priority
                  </span>
                  <h3 className="font-bold text-lg text-gray-900">{ticket.title}</h3>
                  <p className="text-sm text-gray-500">Created on {ticket.createdAt.toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    ticket.status === 'OPEN' ? 'bg-emerald-100 text-emerald-800' :
                    ticket.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {ticket.status}
                  </span>
                  <Link href={`/dashboard/agent/tickets/${ticket.id}`} className="px-4 py-2 border rounded-md hover:bg-gray-50 text-sm font-medium transition">
                    View Thread
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
