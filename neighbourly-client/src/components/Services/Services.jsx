import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ContainerLayout from "../../layouts/ContainerLayout";
import { ClimbingBoxLoader } from "react-spinners";
import { useWorkers } from '../../contexts/WorkersContext';
import { categories, getCategoryByValue } from "../Categories/CategoriesData";

const Services = () => {
  const [params] = useSearchParams();
  const categoryParam = params.get("category");
  const [viewMode, setViewMode] = useState('grid');
  const { getWorkersByCategory } = useWorkers();

  // Get workers based on category filter
  const filteredWorkers = categoryParam 
    ? getWorkersByCategory(categoryParam)
    : getWorkersByCategory(); // Get all workers if no category

  // Get category label
  const getCategoryLabel = () => {
    if (!categoryParam) return 'All Services';
    const foundCategory = getCategoryByValue(categoryParam);
    return foundCategory ? foundCategory.label : categoryParam;
  };

  // Get category description
  const getCategoryDescription = () => {
    if (!categoryParam) return 'Browse all available service professionals in your area.';
    const foundCategory = getCategoryByValue(categoryParam);
    return foundCategory ? foundCategory.description : 'Service professionals in this category.';
  };

  return (
    <ContainerLayout>
      {/* Header section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {getCategoryLabel()} Professionals
            </h1>
            <p className="text-gray-600 mt-1">
              {filteredWorkers.length} {filteredWorkers.length === 1 ? 'professional' : 'professionals'} available
              {categoryParam && ` for ${getCategoryLabel()}`}
            </p>
            <p className="text-gray-500 text-sm mt-1">
              {getCategoryDescription()}
            </p>
          </div>
          
          {/* View mode toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => window.location.href = '/services'}
            className={`px-3 py-1 rounded-full text-sm ${
              !categoryParam 
                ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            All Services
          </button>
          {categories.slice(0, 8).map((category) => (
            <button
              key={category.value}
              onClick={() => window.location.href = `/services?category=${category.value}`}
              className={`px-3 py-1 rounded-full text-sm ${
                categoryParam === category.value 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Show empty state if no workers */}
      {filteredWorkers.length === 0 ? (
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <ClimbingBoxLoader size={15} color="#3B82F6" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              No Workers Available
            </h2>
            <p className="text-gray-600 mb-4">
              {categoryParam ? `No ${getCategoryLabel()} workers available at the moment.` : 'No workers registered yet.'}
            </p>
            {categoryParam ? (
              <p className="text-sm text-gray-500">
                Try another category from the services menu or check back later.
              </p>
            ) : (
              <p className="text-sm text-gray-500">
                Workers will appear here once they register on the platform.
              </p>
            )}
          </div>
        </div>
      ) : (
        /* Show workers in grid or list view */
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map((worker) => (
              <WorkerCard key={worker._id} worker={worker} />
            ))}
          </div>
        ) : (
          <WorkerListView workers={filteredWorkers} />
        )
      )}
    </ContainerLayout>
  );
};

// Worker Card Component for Grid View
const WorkerCard = ({ worker }) => {
  const category = getCategoryByValue(worker.workerType);
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="relative">
        <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
          <img 
            src={worker.photo} 
            alt={worker.name} 
            className="w-24 h-24 rounded-full border-4 border-white object-cover"
          />
        </div>
        {category && (
          <span className="absolute top-3 left-3 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {category.label}
          </span>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{worker.name}</h3>
            <p className="text-sm text-gray-600 capitalize">{worker.workerType}</p>
          </div>
          <div className="flex items-center bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            {worker.rating || "New"}
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {worker.description || 'Professional service provider with excellent customer reviews.'}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {worker.jobsCompleted || 0} jobs
          </div>
          <div className="text-sm font-semibold text-green-600">
            {worker.hourlyRate || '$40-60/hr'}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            worker.availability === 'available' ? 'bg-green-100 text-green-800' :
            worker.availability === 'busy' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {worker.availability === 'available' ? 'Available' :
              worker.availability === 'busy' ? 'Busy' : 'Offline'}
          </span>
          
          <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
};

// Worker List View Component
const WorkerListView = ({ workers }) => (
  <div className="bg-white shadow-md rounded-lg overflow-hidden">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Professional
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Service
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Rating
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Jobs Completed
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {workers.map((worker) => (
            <WorkerRow key={worker._id} worker={worker} />
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Worker Row Component for List View
const WorkerRow = ({ worker }) => {
  const category = getCategoryByValue(worker.workerType);
  
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <img className="h-10 w-10 rounded-full object-cover" src={worker.photo} alt={worker.name} />
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">{worker.name}</div>
            <div className="text-sm text-gray-500">{worker.email}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900 capitalize">{category ? category.label : worker.workerType}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <span className="text-sm text-gray-900">{worker.rating || "New"}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {worker.jobsCompleted || 0}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          worker.availability === 'available' ? 'bg-green-100 text-green-800' :
          worker.availability === 'busy' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {worker.availability === 'available' ? 'Available' :
            worker.availability === 'busy' ? 'Busy' : 'Offline'}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
        <button className="text-green-600 hover:text-green-900">Contact</button>
      </td>
    </tr>
  );
};

export default Services;