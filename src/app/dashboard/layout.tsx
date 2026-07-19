import { getSession } from '@/lib/auth';
import { logoutAction } from '@/app/actions/auth';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }

  const isAgent = session.role === 'AGENT' || session.role === 'ADMIN';

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <span className="font-extrabold text-xl tracking-wide text-blue-400">OMNIDESK</span>
          <span className="text-xs block text-gray-400 mt-1">SaaS Workspace</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {isAgent ? (
            <>
              <Link href="/dashboard/agent" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Queue Dashboard
              </Link>
              <Link href="/dashboard/agent/assigned" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Assigned Tickets
              </Link>
              <Link href="/dashboard/agent/kb" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Knowledge Base
              </Link>
              <Link href="/dashboard/agent/macros" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Response Macros
              </Link>
              <Link href="/dashboard/agent/automations" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Automations
              </Link>
              <Link href="/dashboard/agent/sla" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                SLA Config
              </Link>
              <Link href="/dashboard/agent/tags" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Tag Management
              </Link>
              <Link href="/dashboard/agent/customers" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Customers List
              </Link>
              <Link href="/dashboard/agent/organizations" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Organizations
              </Link>
              <Link href="/dashboard/agent/chat" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                Team Chat
              </Link>
              <Link href="/dashboard/agent/reports" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm text-blue-300 font-semibold">
                Analytics & Exports
              </Link>
              {session.role === 'ADMIN' && (
                <Link href="/dashboard/agent/admin" className="block px-4 py-2.5 rounded hover:bg-red-950/20 text-red-300 transition text-sm">
                  System Admin Panel
                </Link>
              )}
            </>
          ) : (
            <>
              <Link href="/dashboard/customer" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
                My Tickets
              </Link>
              <Link href="/dashboard/customer/tickets/new" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm font-semibold text-blue-300">
                Create New Ticket
              </Link>
            </>
          )}
          <Link href="/dashboard/profile" className="block px-4 py-2.5 rounded hover:bg-gray-800 transition text-sm">
            My User Profile
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800 flex flex-col gap-2">
          <div className="px-4 py-1 text-xs text-gray-400">
            Signed in as <strong className="text-gray-200 block truncate">{session.name || session.email}</strong>
          </div>
          <form action={logoutAction}>
            <button className="w-full text-left px-4 py-2 rounded text-red-400 hover:bg-gray-800 text-sm font-medium">
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Workspace Area */}
      <main className="flex-1 overflow-y-auto bg-gray-50 flex flex-col">
        {children}
      </main>
    </div>
  );
}
