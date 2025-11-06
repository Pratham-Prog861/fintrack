import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to FinTrack
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sign in to manage your finances
          </p>
        </div>
        <SignIn appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-xl"
          }
        }} />
      </div>
    </div>
  );
}
