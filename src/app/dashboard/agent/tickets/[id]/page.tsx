import { db } from '@/lib/db';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { createCommentAction, updateTicketStatusAction, updateTicketAssigneeAction } from '@/app/actions/tickets';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getSession } from '@/lib/auth';
import { TicketStatus } from '@prisma/client';
import { redirect } from 'next/navigation';

export default async function TicketDetailsPage({ params }: { params: { id: string } }) {
  const session = await getSession();
  const ticket = await db.ticket.findUnique({
    where: { id: params.id },
    include: {
      creator: true,
      assignee: true,
      organization: true,
      comments: {
        include: { author: true },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!ticket) {
    return <div className="p-8 text-center text-red-500">Ticket context not found</div>;
  }

  const agents = await db.user.findMany({
    where: { role: 'AGENT' },
  });

  return (
    <div className="p-8 grid grid-cols-3 gap-8">
      {/* Thread Content */}
      <div className="col-span-2 space-y-6">
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
            Ticket ID: {ticket.id}
          </span>
          <h1 className="text-3xl font-extrabold">{ticket.title}</h1>
          <p className="text-gray-700 bg-white p-4 rounded-md border text-sm whitespace-pre-line leading-relaxed">
            {ticket.description}
          </p>
        </div>

        {/* Custom Actions Block */}
        <div className="flex gap-2">
          <form action={async () => {
            'use server';
            await updateTicketStatusAction(ticket.id, TicketStatus.RESOLVED);
          }}>
            <Button variant="primary">Resolve Ticket</Button>
          </form>
          <form action={async () => {
            'use server';
            await updateTicketStatusAction(ticket.id, TicketStatus.PENDING);
          }}>
            <Button variant="secondary">Set Pending</Button>
          </form>
        </div>

        {/* Comments section */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg text-gray-800">Thread Updates</h3>
          {ticket.comments.map((comment) => (
            <div key={comment.id} className={`p-4 rounded-lg border ${
              comment.isInternal ? 'bg-amber-50 border-amber-200' : 'bg-white'
            }`}>
              <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                <span>
                  <strong>{comment.author.name || comment.author.email}</strong> 
                  {comment.isInternal && <span className="ml-2 px-1.5 py-0.5 bg-amber-200 text-amber-800 rounded font-semibold text-[10px]">INTERNAL NOTES</span>}
                </span>
                <span>{comment.createdAt.toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-800 whitespace-pre-line">{comment.body}</p>
            </div>
          ))}
        </div>

        {/* Post Comment Input */}
        <Card>
          <CardHeader>
            <CardTitle className="text-md">New Conversation Response</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createCommentAction} className="space-y-4">
              <input type="hidden" name="ticketId" value={ticket.id} />
              <Textarea name="body" required placeholder="Type comments/notes here..." rows={4} />
              
              {session?.role !== 'CUSTOMER' && (
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="isInternal" value="true" id="isInternal" />
                  <label htmlFor="isInternal" className="text-sm text-gray-600 font-medium">Mark comment as Internal Agent Note</label>
                </div>
              )}

              <Button type="submit">Submit Comment</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Metadata Panel */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Ticket Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase">Customer User</label>
              <div className="font-medium text-gray-900 mt-1">{ticket.creator.name || ticket.creator.email}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase">Assigned Agent</label>
              <form action={async (formData) => {
                'use server';
                const assigned = formData.get('assigneeId') as string;
                await updateTicketAssigneeAction(ticket.id, assigned);
              }} className="mt-1">
                <Select name="assigneeId" defaultValue={ticket.assigneeId || ''} onChange={() => {}}>
                  <option value="">Unassigned</option>
                  {agents.map((ag) => (
                    <option key={ag.id} value={ag.id}>{ag.name}</option>
                  ))}
                </Select>
                <Button type="submit" className="mt-2 w-full h-8 text-xs">Assign Agent</Button>
              </form>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase">SLA Target Group</label>
              <div className="font-medium text-gray-900 mt-1">{ticket.organization?.name || 'Unlinked Org'}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
