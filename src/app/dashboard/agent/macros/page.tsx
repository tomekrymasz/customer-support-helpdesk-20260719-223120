import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function MacrosManagementPage() {
  const macros = await db.macro.findMany({
    orderBy: { createdAt: 'desc' },
  });

  async function createMacroAction(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const replyText = formData.get('replyText') as string;

    if (!name || !replyText) return;

    await db.macro.create({
      data: { name, replyText },
    });

    revalidatePath('/dashboard/agent/macros');
  }

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      {/* Create Macro Form */}
      <div className="col-span-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create Macro</h1>
          <p className="text-gray-500 text-xs mt-1">Predefined response templates to accelerate replies.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-md">New Template Macro</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createMacroAction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Macro Shortcut Name</label>
                <Input name="name" placeholder="e.g. Refund-Policy" required />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Response Template Content</label>
                <Textarea name="replyText" rows={6} placeholder="Dear customer, due to platform requirements..." required />
              </div>
              <Button type="submit" className="w-full">Save Macro Shortcut</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Macros List */}
      <div className="col-span-2 space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Active Shortcuts</h2>
        <div className="space-y-4">
          {macros.map((m) => (
            <Card key={m.id}>
              <CardContent className="p-4 flex flex-col gap-2">
                <div className="font-bold text-blue-600 text-sm">#{m.name}</div>
                <p className="text-xs text-gray-600 bg-gray-50 p-2 border rounded font-mono">{m.replyText}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
