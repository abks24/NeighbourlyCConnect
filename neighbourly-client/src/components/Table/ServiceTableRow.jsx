import { FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const categoryColors = {
  plumber: {
    bg: "bg-blue-100/60",
    text: "text-blue-500",
    dot: "bg-blue-500",
  },
  electrician: {
    bg: "bg-yellow-100/60",
    text: "text-yellow-500",
    dot: "bg-yellow-500",
  },
  cleaner: {
    bg: "bg-green-100/60",
    text: "text-green-500",
    dot: "bg-green-500",
  },
  gardener: {
    bg: "bg-green-100/60",
    text: "text-green-500",
    dot: "bg-green-500",
  },
  carpenter: {
    bg: "bg-orange-100/60",
    text: "text-orange-500",
    dot: "bg-orange-500",
  },
  // Add more worker types as needed
  default: {
    bg: "bg-gray-100/60",
    text: "text-gray-500",
    dot: "bg-gray-500",
  }
};

const ServiceTableRow = ({ service, isRegistered = false }) => {
  const worker = service;
  
  const colorScheme = categoryColors[worker?.workerType?.toLowerCase()] || categoryColors.default;

  // Availability styles
  const availabilityStyles = {
    available: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      label: 'Available',
      dot: 'bg-green-500'
    },
    busy: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      label: 'Busy',
      dot: 'bg-yellow-500'
    },
    offline: {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      label: 'Offline',
      dot: 'bg-gray-500'
    }
  };

  const availability = worker?.availability || 'available';
  const availStyle = availabilityStyles[availability];

  return (
    <tr className="bg-white divide-y divide-gray-200 dark:divide-gray-700 font-roboto hover:bg-gray-50 transition-colors duration-150">
      <td className="px-4 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
        <div className="inline-flex items-center gap-x-3">
          <div className="flex items-center gap-x-2">
            <img
              className="object-cover w-12 h-12 rounded-full border-2 border-white shadow-sm"
              src={worker?.photo || 'https://via.placeholder.com/48x48?text=No+Image'}
              alt={worker?.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/48x48?text=No+Image';
              }}
            />
            <div>
              <div className="flex items-center">
                <h2 className="font-semibold text-gray-800">
                  {worker?.name}
                </h2>
                {isRegistered && (
                  <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full border border-blue-200">
                    You
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">{worker?.email}</p>
              {worker?.rating && (
                <div className="flex items-center mt-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-xs text-gray-500 ml-1">
                    {worker.rating} ({worker.jobsCompleted || 0} jobs)
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </td>
      
      <td className="px-12 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
        <div className={`inline-flex items-center px-3 py-1 rounded-full gap-x-2 ${colorScheme.bg} border ${colorScheme.text.replace('text-', 'border-')}/20`}>
          <span className={`h-1.5 w-1.5 rounded-full ${colorScheme.dot}`} />
          <span className={`text-sm font-normal ${colorScheme.text}`}>
            {worker?.workerType ? worker.workerType.charAt(0).toUpperCase() + worker.workerType.slice(1) : 'General Worker'}
          </span>
        </div>
      </td>
      
      <td className="px-4 py-4 text-sm text-gray-900 whitespace-nowrap">
        <div className="flex items-center">
          <span className="text-gray-600">📞</span>
          <span className="ml-2 font-mono">{worker?.phone || 'Not provided'}</span>
        </div>
      </td>
      
      <td className="px-4 py-4 text-sm text-gray-900 whitespace-nowrap">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${availStyle.dot}`} />
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${availStyle.bg} ${availStyle.text}`}>
              {availStyle.label}
            </span>
          </div>
          {isRegistered && (
            <p className="text-xs text-gray-500 mt-1">This is your profile</p>
          )}
        </div>
      </td>

      <td className="px-4 py-4 text-sm">
        <Link
          to={`/worker/${worker?._id}`}
          className="flex justify-center items-center group"
          title="View worker details"
        >
          <div className="p-2 rounded-lg group-hover:bg-sky-100 transition-colors duration-200">
            <FaExternalLinkAlt
              size={18}
              className="text-gray-600 group-hover:text-sky-600 group-hover:scale-110 transition-all duration-200"
            />
          </div>
        </Link>
      </td>
    </tr>
  );
};

export default ServiceTableRow;