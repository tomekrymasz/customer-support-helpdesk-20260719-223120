import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function AutomationsPage() {
  const automations = await db.automation.findMany({
    orderBy: { name: 'asc' },
  });

  async function createAutomation(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const triggerEvent = formData.get('triggerEvent') as string;

    if (!name || !triggerEvent) return;

    await db.automation.create({
      data: {
        name,
        triggerEvent,
        conditions: JSON.stringify([{ field: 'priority', value: 'HIGH' }]),
        actions: JSON.stringify([{ type: 'assignee', value: 'auto-route' }]),
      },
    });

    revalidatePath('/dashboard/agent/automations');
  }

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      <div className="col-span-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">New Trigger</h1>
          <p className="text-gray-500 text-xs">Run background jobs on Ticket update events.</p>
        </div>
        <Card>
          <CardContent className="p-6">
            <form action={createAutomation} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Automation Name</label>
                <Input name="name" required placeholder="Assign Escalations" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Triggering Action</label>
                <Input name="triggerEvent" required placeholder="Ticket.Created" />
              </div>
              <Button type="submit" className="w-full">Create Automation Rule</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-2 space-y-6">
        <h2 className="text-2xl font-bold">Rule Engine Operations</h2>
        <div className="space-y-4">
          {automations.map((aut) => (
            <Card key={aut.id}>
              <CardContent className="p-4 flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm text-gray-900">{aut.name}</div>
                  <div className="text-xs text-gray-500">Trigger: {aut.triggerEvent}</div>
                </div>
                <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs font-semibold rounded">Active</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
