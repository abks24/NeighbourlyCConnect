import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

// Simple inline loading spinner component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
  </div>
);

const WorkersList = () => {
  const navigate = useNavigate();
  
  const { data: workers = [], isLoading, error } = useQuery({
    queryKey: ["workers"],
    queryFn: async () => {
      try {
        console.log('Fetching workers from:', `${import.meta.env.VITE_API_URL}/users`);
        const res = await fetch(`${import.meta.env.VITE_API_URL}/users`);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const allUsers = await res.json();
        console.log('All users from API:', allUsers);
        
        // Filter for workers and handle different field names
        const workers = allUsers.filter(u => u.role === "worker");
        console.log('Filtered workers:', workers);
        
        return workers;
      } catch (error) {
        console.error('Error fetching workers:', error);
        throw error;
      }
    },
  });
  if (isLoading) return <div className="p-4">Loading workers...</div>;
  // if (isLoading) return <LoadingSpinner />;
  
  if (error) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Available Workers</h2>
        <p className="text-red-500">Error loading workers: {error.message}</p>
        <p className="text-sm text-gray-600">
          Please check if the backend server is running and the API endpoint is correct.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Available Workers</h2>
      
      {workers.length === 0 ? (
        <p className="text-gray-500">No workers available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workers.map(worker => (
            <div key={worker._id} className="border rounded-lg p-4 shadow-md">
              {/* Handle both displayName and name fields */}
              <p className="font-semibold">Name: {worker.displayName || worker.name || 'N/A'}</p>
              <p className="text-gray-600">Email: {worker.email}</p>
              <p className="text-gray-600">Type: {worker.workerType || 'Not specified'}</p>
              <p className="text-gray-600">Role: {worker.role}</p>
              <p className="text-gray-600">Status: {worker.status || 'Unknown'}</p>
              
              {worker.photo && (
                <img 
                  src={worker.photo} 
                  alt={worker.displayName || worker.name} 
                  className="w-20 h-20 rounded-full mt-2"
                />
              )}
              
              <button
                className="btn btn-primary mt-4 w-full"
                onClick={() => navigate(`/book-worker/${worker._id}`)}
              >
                Book Worker
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkersList;