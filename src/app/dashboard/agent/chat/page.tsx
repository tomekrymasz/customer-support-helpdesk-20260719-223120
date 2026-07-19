import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { getSession } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default async function TeamChatPage() {
  const session = await getSession();

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 flex-1 flex flex-col h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Team Chat Room</h1>
        <p className="text-gray-500">Secure internal coordination and broadcast announcements for operations.</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-[400px]">
        <CardHeader className="border-b">
          <CardTitle className="text-sm">#ops-internal-discussion</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between p-6">
          <div className="space-y-4 overflow-y-auto max-h-[300px]">
            <div className="bg-gray-100 p-3 rounded-md text-sm max-w-md">
              <span className="block text-[10px] font-bold text-gray-500 mb-1">Admin User</span>
              High-priority tickets incoming regarding provisioning timeout issue. Please monitor closely!
            </div>
          </div>

          <div className="flex gap-2 mt-4 pt-4 border-t">
            <Input className="flex-1" placeholder="Send secure team message..." />
            <Button>Send</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
