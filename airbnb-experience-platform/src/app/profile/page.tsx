import UserProfile from "@/components/user/UserProfile";
import BookingHistory from "@/components/user/BookingHistory";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-50 to-orange-50 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            👤 My Profile
          </h1>
          <p className="text-lg text-gray-600 mt-2">Manage your account and bookings</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <UserProfile name="Paul Prince" email="paul@example.com" />
          </div>

          {/* Booking History Section */}
          <div className="lg:col-span-2">
            <BookingHistory />
          </div>
        </div>
      </div>
    </main>
  );
}