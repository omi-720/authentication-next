"use client";

import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

// Dynamic import for heavy chart component (performance optimization)
const HeavyChart = dynamic(() => import("@/components/HeavyChart"), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading chart...</p>
      </div>
    </div>
  )
});

interface UserData {
  message: string;
  data: {
    email: string;
    role: string;
    preferences: Record<string, any>;
    createdAt: string;
    lastLogin: string;
  };
}

export default function DashboardContent() {
  const { data: session } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUserData() {
      try {
        const response = await fetch("/api/user-data");
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    }

    if (session) {
      fetchUserData();
    }
  }, [session]);

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back, {session.user.email}! You are logged in as a {session.user.role}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Info Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Your Information</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-600">Email:</span>
                <span className="ml-2">{session.user.email}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Role:</span>
                <span className="ml-2 capitalize">{session.user.role}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">User ID:</span>
                <span className="ml-2">{session.user.id}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Session Status:</span>
                <span className="ml-2 text-green-600">Active</span>
              </div>
              {userData && (
                <div>
                  <span className="font-medium text-gray-600">Last Login:</span>
                  <span className="ml-2">
                    {new Date(userData.data.lastLogin).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
                <div className="font-medium text-blue-800">View Analytics</div>
                <div className="text-sm text-blue-600">Check your dashboard metrics</div>
              </button>
              <button className="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-md transition-colors">
                <div className="font-medium text-green-800">Update Profile</div>
                <div className="text-sm text-green-600">Manage your account settings</div>
              </button>
              <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors">
                <div className="font-medium text-purple-800">View Reports</div>
                <div className="text-sm text-purple-600">Access detailed reports</div>
              </button>
            </div>
          </div>
        </div>

        {/* Analytics Chart (Heavy Component - Dynamically Imported) */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Analytics Overview</h2>
          <HeavyChart />
        </div>

        {/* Performance Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-blue-600">1,234</div>
            <div className="text-gray-600">Total Views</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-green-600">89%</div>
            <div className="text-gray-600">Performance Score</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-purple-600">42</div>
            <div className="text-gray-600">Active Users</div>
          </div>
        </div>

        {/* API Test Section */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold mb-4">API Test</h2>
          <button
            onClick={async () => {
              const response = await fetch("/api/fast");
              const data = await response.json();
              alert(`Edge API Response: ${JSON.stringify(data, null, 2)}`);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Test Edge API
          </button>
        </div>
      </div>
    </div>
  );
}
