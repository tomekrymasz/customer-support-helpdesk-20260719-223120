import { db } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';

export default async function CustomersListPage() {
  const customers = await db.user.findMany({
    where: { role: 'CUSTOMER' },
    include: { organization: true },
  });

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Platform Customers</h1>
        <p className="text-gray-500">Contact information, associated accounts, and profiles.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {customers.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-6 space-y-2">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase">
                {c.name ? c.name[0] : 'U'}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{c.name || 'Anonymous User'}</h3>
                <p className="text-xs text-gray-500">{c.email}</p>
              </div>
              <div className="text-xs pt-2 border-t flex justify-between">
                <span className="text-gray-400">Organization</span>
                <span className="font-semibold text-gray-700">{c.organization?.name || 'Self-Registered'}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
