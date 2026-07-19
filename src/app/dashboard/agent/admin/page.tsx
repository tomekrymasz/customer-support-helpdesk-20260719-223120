import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { redirect } from 'next/navigation';

export default async function AdminPanelPage() {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') {
    redirect('/dashboard/agent');
  }

  const usersCount = await db.user.count();
  const sessionsCount = await db.session.count();

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-red-950">System Admin Control Center</h1>
        <p className="text-gray-500">Configure global app parameters, review active user sessions, and inspect system-level audits.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-red-100">
          <CardHeader>
            <CardTitle>System Load Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Total Registered Accounts</span>
              <span className="font-bold">{usersCount}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Active Access Sessions</span>
              <span className="font-bold">{sessionsCount}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
