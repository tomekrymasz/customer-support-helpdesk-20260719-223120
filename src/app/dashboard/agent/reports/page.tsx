import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { db } from '@/lib/db';

export default async function ReportingAnalyticsPage() {
  const totalTickets = await db.ticket.count();
  const openCount = await db.ticket.count({ where: { status: 'OPEN' } });
  const pendingCount = await db.ticket.count({ where: { status: 'PENDING' } });
  const resolvedCount = await db.ticket.count({ where: { status: 'RESOLVED' } });

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Analytics & Audits</h1>
          <p className="text-gray-500">Evaluate ticket backlogs, throughput, and export compliance reports.</p>
        </div>
        <a href="/api/reports/export" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition shadow text-sm">
          Export Raw Tickets (CSV)
        </a>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-xs font-semibold text-gray-500 uppercase">Total Tickets Raised</div>
            <div className="text-3xl font-extrabold mt-1 text-gray-900">{totalTickets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-xs font-semibold text-gray-500 uppercase">Active Backlog (Open)</div>
            <div className="text-3xl font-extrabold mt-1 text-emerald-600">{openCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-xs font-semibold text-gray-500 uppercase">In-Review (Pending)</div>
            <div className="text-3xl font-extrabold mt-1 text-yellow-600">{pendingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-xs font-semibold text-gray-500 uppercase">Resolved Cases</div>
            <div className="text-3xl font-extrabold mt-1 text-gray-600">{resolvedCount}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
