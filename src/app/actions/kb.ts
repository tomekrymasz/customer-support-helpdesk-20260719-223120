'use server';

import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createKbArticleAction(formData: FormData) {
  const session = await getSession();
  if (!session || session.role === 'CUSTOMER') throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  const isPublic = formData.get('isPublic') === 'true';

  if (!title || !content) throw new Error('All fields are required');

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  await db.knowledgeBase.create({
    data: {
      title,
      slug,
      content,
      isPublic,
      authorId: session.userId,
    },
  });

  revalidatePath('/dashboard/agent/kb');
  redirect('/dashboard/agent/kb');
}
