import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function TagManagementPage() {
  const tags = await db.tag.findMany();

  async function createTag(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const color = formData.get('color') as string;

    if (!name) return;

    await db.tag.create({
      data: { name, color: color || '#2563EB' },
    });

    revalidatePath('/dashboard/agent/tags');
  }

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      <div className="col-span-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Tags Management</h1>
          <p className="text-gray-500 text-xs">Label categorizations for sorting workflows.</p>
        </div>
        <Card>
          <CardContent className="p-4">
            <form action={createTag} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Tag Name</label>
                <Input name="name" required placeholder="API-Failure" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tag Theme Color (Hex)</label>
                <Input name="color" type="color" defaultValue="#2563EB" />
              </div>
              <Button type="submit" className="w-full">Save System Tag</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-2 space-y-6">
        <h2 className="text-2xl font-bold">Created Routing Tags</h2>
        <div className="flex gap-2 flex-wrap">
          {tags.map((t) => (
            <span key={t.id} style={{ backgroundColor: t.color }} className="text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase shadow-sm">
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
