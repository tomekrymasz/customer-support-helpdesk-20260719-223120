import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-3xl text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Omnichannel Customer Service, <span className="text-blue-600">Perfected</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Equip your customer operations team with the ultimate context, enterprise workflows, powerful automations, and intelligent routing.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition">
            Access Workspace
          </Link>
          <Link href="/signup" className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-lg border shadow-sm transition">
            Start Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}
