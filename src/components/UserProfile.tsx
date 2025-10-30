/* eslint-disable @next/next/no-img-element */
// components/UserProfile.tsx
"use client";

import { authClient } from "@/lib/auth-client";

export default function UserProfile() {
  const { data: session, isPending, error } = authClient.useSession();

  if (isPending) {
    return <div className="p-4">Memuat profil...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">Error: {error.message}</div>;
  }

  const user = session?.user;

  if (!user) {
    return <div className="p-4">Tidak ada user yang login</div>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex items-center gap-4">
        {user.image && (
          <img
            src={user.image}
            alt={user.name || "User"}
            className="w-16 h-16 rounded-full"
          />
        )}
        <div>
          <h2 className="text-2xl font-bold">{user.name || "User"}</h2>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
