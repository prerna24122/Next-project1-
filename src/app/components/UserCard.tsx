import { User } from '../types';

// Define what props this component receives
interface UserCardProps {
  user: User;  // One user object
}

// Component that displays a single user card
export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
      {/* User's name as heading */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        {user.name}
      </h2>
      
      {/* User information */}
      <div className="space-y-2 text-gray-600">
        <p className="flex items-center">
          <span className="font-semibold mr-2">📧 Email:</span>
          {user.email}
        </p>
        <p className="flex items-center">
          <span className="font-semibold mr-2">📞 Phone:</span>
          {user.phone}
        </p>
        <p className="flex items-center">
          <span className="font-semibold mr-2">🌐 Website:</span>
          {user.website}
        </p>
        <p className="flex items-center">
          <span className="font-semibold mr-2">🏢 Company:</span>
          {user.company.name}
        </p>
      </div>
    </div>
  );
}