import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default async function AgentDashboardQueue() {
  const tickets = await db.ticket.findMany({
    include: {
      creator: true,
      assignee: true,
      organization: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Global Support Queue</h1>
          <p className="text-gray-500">Omnichannel operational queues for real-time dispatching.</p>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="py-4 px-6">Customer & Ticket</th>
              <th className="py-4 px-6">Status</th>
              <th className="py-4 px-6">Priority</th>
              <th className="py-4 px-6">Organization</th>
              <th className="py-4 px-6">Assignee</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-gray-50/50">
                <td className="py-4 px-6">
                  <div className="font-semibold text-gray-900">{ticket.title}</div>
                  <div className="text-xs text-gray-500">by {ticket.creator.name || ticket.creator.email}</div>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                    ticket.status === 'OPEN' ? 'bg-emerald-100 text-emerald-800' :
                    ticket.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {ticket.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                    ticket.priority === 'URGENT' ? 'bg-red-100 text-red-800' :
                    ticket.priority === 'HIGH' ? 'bg-amber-100 text-amber-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-600 font-medium">
                  {ticket.organization?.name || 'Self-Registered'}
                </td>
                <td className="py-4 px-6 text-gray-600">
                  {ticket.assignee?.name || <em className="text-gray-400">Unassigned</em>}
                </td>
                <td className="py-4 px-6 text-right">
                  <Link href={`/dashboard/agent/tickets/${ticket.id}`} className="px-3.5 py-1.5 bg-blue-50 text-blue-600 font-medium rounded hover:bg-blue-100 transition text-xs">
                    Inspect
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
