"use client";
import Button from "@/components/shared/Button";

type UserProfileProps = {
  name: string;
  email: string;
};

export default function UserProfile({ name, email }: UserProfileProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header with avatar background */}
      <div className="h-32 bg-gradient-to-r from-rose-400 to-orange-400"></div>

      {/* Content */}
      <div className="p-6 -mt-16 relative">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center text-white text-5xl shadow-lg border-4 border-white">
            👤
          </div>
        </div>

        {/* User Info */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">{name}</h2>
          <p className="text-gray-600 mt-2">{email}</p>
        </div>

        {/* Info Cards */}
        <div className="space-y-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Member Since</p>
            <p className="text-lg font-semibold text-gray-900">January 2024</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Verifications</p>
            <div className="flex gap-2 mt-2">
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                ✓ Email
              </span>
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                ✓ Identity
              </span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Host Rating</p>
            <div className="flex items-center gap-2">
              <span className="text-yellow-500 text-lg">⭐</span>
              <p className="text-lg font-semibold text-gray-900">4.9 (156 reviews)</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="primary" className="w-full">
            Edit Profile
          </Button>
          <Button variant="outline" className="w-full">
            Account Settings
          </Button>
          <Button variant="secondary" className="w-full">
            Help & Support
          </Button>
        </div>
      </div>
    </div>
  );
}
