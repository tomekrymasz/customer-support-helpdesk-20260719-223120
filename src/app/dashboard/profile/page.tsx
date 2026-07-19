import { getSession } from '@/lib/auth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default async function UserProfilePage() {
  const session = await getSession();

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your User Profile</h1>
        <p className="text-gray-500">Review your organizational authorization credentials and status details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Security Account Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase">User Name</label>
            <div className="text-md font-bold mt-1">{session?.name || 'Unspecified'}</div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase">Primary Email Address</label>
            <div className="text-md font-bold mt-1">{session?.email}</div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase">Assigned Access Role</label>
            <div className="mt-1">
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded font-extrabold text-xs">
                {session?.role}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
