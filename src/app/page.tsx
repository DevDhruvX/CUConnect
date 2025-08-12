import Link from "next/link";
import Dashboard from "./dashboard"; // ✅ Make sure dashboard is in /dashboard/page.tsx
import loginpage from "./authlogin/login";


export default function Home() {
  return (
    <div className="p-6 space-y-8">
      {/* Navigation Menu */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Navigation</h1>
        <ul className="space-y-2 list-disc pl-5">
          <li><Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/auth/login">Login</Link></li>
          <li><Link href="/auth/signup">Signup</Link></li>
          <li><Link href="/mentors/ask">Ask Mentor</Link></li>
          <li><Link href="/chat">Chat</Link></li>
        </ul>
      </div>

      {/* Dashboard Display */}
      <div className="border-t pt-6">
        <Dashboard />
      </div>
    </div>
  );
}
