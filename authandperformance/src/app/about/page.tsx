// ISR page - revalidates every 60 seconds
export const revalidate = 60;

export default async function AboutPage() {
  // Simulate data fetching that could be cached
  const timestamp = new Date().toISOString();
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About Our Dashboard</h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              This is a secure and optimized Next.js dashboard application built with modern 
              web technologies and best practices.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Features</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
              <li>🔐 Authentication with NextAuth.js (Credentials + Google OAuth)</li>
              <li>👥 Role-based authorization (Admin/User)</li>
              <li>📊 Dynamic chart loading for performance</li>
              <li>🚀 Server-side rendering (SSR) for dashboard</li>
              <li>⚡ Incremental Static Regeneration (ISR) for this page</li>
              <li>🖼️ Optimized image loading with next/image</li>
              <li>📱 Responsive design with Tailwind CSS</li>
              <li>⚡ Edge runtime API routes</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Performance Optimizations</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
              <li>Bundle analysis with @next/bundle-analyzer</li>
              <li>Dynamic imports for heavy components</li>
              <li>Image optimization with proper sizing and lazy loading</li>
              <li>Different rendering strategies (SSR, ISR, Static)</li>
              <li>Edge runtime for fast API responses</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Technology Stack</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800">Frontend</h3>
                <ul className="text-sm text-blue-600 mt-2">
                  <li>Next.js 15</li>
                  <li>React 19</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800">Authentication</h3>
                <ul className="text-sm text-green-600 mt-2">
                  <li>NextAuth.js</li>
                  <li>JWT Strategy</li>
                  <li>Google OAuth</li>
                  <li>Bcrypt</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800">Performance</h3>
                <ul className="text-sm text-purple-600 mt-2">
                  <li>Dynamic Imports</li>
                  <li>Image Optimization</li>
                  <li>Bundle Analyzer</li>
                  <li>Edge Runtime</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Page generated at: <span className="font-mono">{timestamp}</span>
                <br />
                <em>This page uses ISR and revalidates every 60 seconds.</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
