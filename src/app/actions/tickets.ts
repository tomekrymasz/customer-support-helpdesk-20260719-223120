'use server';

import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { TicketStatus, TicketPriority } from '@prisma/client';

export async function createTicketAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const priority = (formData.get('priority') as TicketPriority) || TicketPriority.MEDIUM;

  if (!title || !description) throw new Error('All fields are required');

  const user = await db.user.findUnique({
    where: { id: session.userId },
  });

  await db.ticket.create({
    data: {
      title,
      description,
      priority,
      status: TicketStatus.OPEN,
      creatorId: session.userId,
      organizationId: user?.organizationId,
    },
  });

  revalidatePath('/dashboard/customer');
  revalidatePath('/dashboard/agent');
}

export async function createCommentAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error('Unauthorized');

  const ticketId = formData.get('ticketId') as string;
  const body = formData.get('body') as string;
  const isInternal = formData.get('isInternal') === 'true';

  if (!ticketId || !body) throw new Error('Comments require text contents');

  await db.comment.create({
    data: {
      body,
      ticketId,
      authorId: session.userId,
      isInternal: session.role === 'CUSTOMER' ? false : isInternal,
    },
  });

  revalidatePath(`/dashboard/agent/tickets/${ticketId}`);
  revalidatePath(`/dashboard/customer/tickets/${ticketId}`);
}

export async function updateTicketStatusAction(ticketId: string, status: TicketStatus) {
  const session = await getSession();
  if (!session || session.role === 'CUSTOMER') throw new Error('Unauthorized');

  await db.ticket.update({
    where: { id: ticketId },
    data: { status },
  });

  revalidatePath(`/dashboard/agent/tickets/${ticketId}`);
}

export async function updateTicketAssigneeAction(ticketId: string, assigneeId: string) {
  const session = await getSession();
  if (!session || session.role === 'CUSTOMER') throw new Error('Unauthorized');

  await db.ticket.update({
    where: { id: ticketId },
    data: { assigneeId: assigneeId || null },
  });

  revalidatePath(`/dashboard/agent/tickets/${ticketId}`);
}
