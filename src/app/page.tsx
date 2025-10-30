/* eslint-disable @next/next/no-img-element */
// app/page.tsx
"use client";

import LoginButton from "@/components/LoginButton";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6">
            Client App (localhost:3001)
          </h1>

          {session ? (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  Selamat datang, {session.user.name}!
                </h2>
                <div className="bg-gray-50 rounded p-4 space-y-2">
                  <p>
                    <strong>Email:</strong> {session.user.email}
                  </p>
                  <p>
                    <strong>ID:</strong> {session.user.id}
                  </p>
                  {session.user.image && (
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="w-16 h-16 rounded-full mt-2"
                    />
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700"
              >
                Logout
              </button>

              <div className="mt-6 p-4 bg-blue-50 rounded">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tips:</strong> Buka{" "}
                  <a
                    href="http://localhost:3000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-blue-900"
                  >
                    localhost:3000
                  </a>{" "}
                  di tab lain. Jika Anda sudah login di sini, Anda akan otomatis
                  login di sana juga!
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="mb-6 text-gray-600">
                Anda belum login. Klik tombol di bawah untuk login menggunakan
                OIDC Provider (Auth Server).
              </p>

              <LoginButton />

              <div className="mt-6 p-4 bg-gray-50 rounded text-sm text-gray-600">
                <p className="mb-2">
                  <strong>ℹ️ Cara kerja SSO:</strong>
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Klik tombol &ldquo;Login dengan SSO&rdquo;</li>
                  <li>Akan redirect ke Auth Server (localhost:3000)</li>
                  <li>Login dengan email/password di sana</li>
                  <li>Otomatis kembali ke sini dan sudah login!</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
