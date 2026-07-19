import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default async function KbListPage() {
  const articles = await db.knowledgeBase.findMany({
    include: { author: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-gray-500">Draft or publish self-service guides for customers and internal teams.</p>
        </div>
        <Link href="/dashboard/agent/kb/new" className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow">
          Create New Article
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {articles.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-gray-500">No articles created yet.</div>
        ) : (
          articles.map((art) => (
            <Card key={art.id} className="hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-lg">{art.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600 line-clamp-3">{art.content}</p>
                <div className="flex justify-between items-center text-xs text-gray-400 pt-2 border-t">
                  <span>Author: {art.author.name}</span>
                  <span className={`px-2 py-0.5 rounded font-bold uppercase ${art.isPublic ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {art.isPublic ? 'Public' : 'Draft'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
