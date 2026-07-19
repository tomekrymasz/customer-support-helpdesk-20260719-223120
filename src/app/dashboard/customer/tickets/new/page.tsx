import { createTicketAction } from '@/app/actions/tickets';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export default function CreateTicketPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Open Support Request</h1>
        <p className="text-gray-500">Our engineering team answers all high priority items within SLA targets.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ticket Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createTicketAction} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Title</label>
              <Input name="title" required placeholder="Describe issue in short phrase" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <Select name="priority">
                <option value="LOW">Low (General Query)</option>
                <option value="MEDIUM">Medium (Internal Block)</option>
                <option value="HIGH">High (Production Blocked)</option>
                <option value="URGENT">Urgent (System Down)</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Detailed Explanation</label>
              <Textarea name="description" rows={6} required placeholder="Include actions taken and environment logs if applicable..." />
            </div>

            <div className="flex gap-4 justify-end">
              <Button type="submit" className="px-6">Submit Ticket</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
