import { db } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { revalidatePath } from 'next/cache';

export default async function OrganizationsPage() {
  const organizations = await db.organization.findMany({
    include: { users: true },
  });

  async function createOrganization(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const domain = formData.get('domain') as string;

    if (!name) return;

    await db.organization.create({
      data: { name, domain },
    });

    revalidatePath('/dashboard/agent/organizations');
  }

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      <div className="col-span-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">New Organization</h1>
          <p className="text-gray-500 text-xs">Define premium accounts with shared user domains.</p>
        </div>
        <Card>
          <CardContent className="p-4">
            <form action={createOrganization} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Company Name</label>
                <Input name="name" required placeholder="Stripe Inc" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email Domain Target</label>
                <Input name="domain" placeholder="stripe.com" />
              </div>
              <Button type="submit" className="w-full">Save Organization</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="col-span-2 space-y-6">
        <h2 className="text-2xl font-bold">Registered Corporate Orgs</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {organizations.map((org) => (
            <Card key={org.id}>
              <CardContent className="p-6 space-y-2">
                <h3 className="font-bold text-lg">{org.name}</h3>
                <p className="text-xs text-gray-500">Domain: {org.domain || 'N/A'}</p>
                <div className="text-xs pt-2 border-t">
                  <span className="font-semibold text-gray-700">{org.users.length} Active Users</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
