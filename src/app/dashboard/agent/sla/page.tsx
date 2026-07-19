import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function SlaConfigPage() {
  const organizations = await db.organization.findMany();
  const slas = await db.sla.findMany({
    include: { organization: true },
  });

  async function createSla(formData: FormData) {
    'use server';
    const orgId = formData.get('organizationId') as string;
    const responseTime = parseInt(formData.get('responseTime') as string);
    const resolutionTime = parseInt(formData.get('resolutionTime') as string);

    if (!orgId || !responseTime || !resolutionTime) return;

    await db.sla.upsert({
      where: { organizationId: orgId },
      update: { responseTimeMin: responseTime, resolutionTimeMin: resolutionTime },
      create: { organizationId: orgId, responseTimeMin: responseTime, resolutionTimeMin: resolutionTime },
    });

    revalidatePath('/dashboard/agent/sla');
  }

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      <div className="col-span-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">SLA Configuration</h1>
          <p className="text-gray-500 text-xs">Define organizational reply targets.</p>
        </div>
        <Card>
          <CardContent className="p-4">
            <form action={createSla} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Target Organization</label>
                <select name="organizationId" className="w-full border p-2 rounded-md bg-white text-sm">
                  {organizations.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Initial Response SLA (Minutes)</label>
                <Input name="responseTime" type="number" required defaultValue="60" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Total Resolution SLA (Minutes)</label>
                <Input name="resolutionTime" type="number" required defaultValue="240" />
              </div>
              <Button type="submit" className="w-full">Enforce SLA Rule</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-2 space-y-6">
        <h2 className="text-2xl font-bold">SLA Targets Mapping</h2>
        <div className="space-y-4">
          {slas.map((s) => (
            <Card key={s.id}>
              <CardContent className="p-4 flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm">{s.organization.name} SLA Policy</div>
                  <div className="text-xs text-gray-500">Must Reply within: {s.responseTimeMin} mins</div>
                </div>
                <div className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded font-bold">
                  {s.resolutionTimeMin} Min Resolve Max
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
