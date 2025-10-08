import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold mb-4">Welcome to My App</h1>
      <p className="text-lg mb-8">Frontend-only demo with login/signup</p>
      <div className="flex gap-4">
        <Link
          href="/auth/login"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Login
        </Link>
        <Link
          href="/auth/signup"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Signup
        </Link>
      </div>
    </div>
  );
}
