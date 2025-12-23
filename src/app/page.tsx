import { User } from './types';
import UserCard from './components/UserCard';

// Function to fetch users (runs on SERVER)
async function getUsers(): Promise<User[]> {
  try {
    // Fetch from our API route
    const response = await fetch('http://localhost:3000/api/users', {
      cache: 'no-store',  // Always get fresh data (don't cache)
    });

    // Check if successful
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }

    // Return users array
    return response.json();
    
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];  // Return empty array on error
  }
}

// Main page component (can be async in App Router!)
export default async function Home() {
  // Fetch users when page loads
  const users = await getUsers();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page title */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          User Directory
        </h1>
        
        {/* Conditional rendering */}
        {users.length === 0 ? (
          <p className="text-center text-gray-600">No users found.</p>
        ) : (
          /* Grid layout for cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}