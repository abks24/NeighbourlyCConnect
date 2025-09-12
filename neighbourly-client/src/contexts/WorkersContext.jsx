import { createContext, useContext, useState, useEffect } from 'react';

const WorkersContext = createContext();

export const useWorkers = () => {
  const context = useContext(WorkersContext);
  if (!context) {
    throw new Error('useWorkers must be used within a WorkersProvider');
  }
  return context;
};

export const WorkersProvider = ({ children }) => {
  const [workers, setWorkers] = useState([]);

  // Load workers from localStorage on component mount
  useEffect(() => {
    const savedWorkers = localStorage.getItem('registeredWorkers');
    if (savedWorkers) {
      try {
        const parsedWorkers = JSON.parse(savedWorkers);
        setWorkers(Array.isArray(parsedWorkers) ? parsedWorkers : []);
      } catch (error) {
        console.error('Error parsing workers from localStorage:', error);
        setWorkers([]);
      }
    }
  }, []);

  // Save workers to localStorage whenever workers change
  useEffect(() => {
    localStorage.setItem('registeredWorkers', JSON.stringify(workers));
  }, [workers]);

  const addWorker = (workerData) => {
    const newWorker = {
      _id: Date.now().toString(),
      ...workerData,
      status: 'Available',
      role: 'worker',
      availability: 'available',
      phone: workerData.phone || 'Not provided',
      rating: 5, // Default rating for new workers
      jobsCompleted: 0,
      createdAt: new Date().toISOString(),
      // Note: No isDemo property means it's a registered worker
    };
    
    setWorkers(prev => {
      const updatedWorkers = [...prev, newWorker];
      return updatedWorkers;
    });
    
    return newWorker;
  };

  const getWorkersByCategory = (category = null) => {
    if (!category || category === 'all') return workers;
    
    return workers.filter(worker => 
      worker.workerType && worker.workerType.toLowerCase() === category.toLowerCase()
    );
  };

  const getWorkerById = (workerId) => {
    return workers.find(worker => worker._id === workerId);
  };

  const updateWorker = (workerId, updates) => {
    setWorkers(prev => prev.map(worker => 
      worker._id === workerId ? { ...worker, ...updates } : worker
    ));
  };

  const value = {
    workers,
    addWorker,
    getWorkersByCategory,
    getWorkerById,
    updateWorker
  };

  return (
    <WorkersContext.Provider value={value}>
      {children}
    </WorkersContext.Provider>
  );
};

export default WorkersContext;