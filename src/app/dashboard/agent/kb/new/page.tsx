import { createKbArticleAction } from '@/app/actions/kb';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function CreateKbArticlePage() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create KB Article</h1>
        <p className="text-gray-500">Add detailed diagnostic or user guides to the workspace library.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Article Composer</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createKbArticleAction} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Article Title</label>
              <Input name="title" required placeholder="e.g. How to connect external custom domains" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Article Body Content (Markdown/Text)</label>
              <Textarea name="content" rows={12} required placeholder="Paste or type troubleshooting steps..." />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" name="isPublic" value="true" defaultChecked id="isPublic" />
              <label htmlFor="isPublic" className="text-sm font-medium text-gray-600">Publish Article (Publicly accessible to all customers)</label>
            </div>

            <div className="flex gap-4 justify-end">
              <Button type="submit">Publish Article</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
