import { useState, useEffect } from 'react';
import { Moon, Sun, Plus, Truck } from 'lucide-react';
import KpiCards from './components/KpiCards';
import VehicleTable from './components/VehicleTable';
import VehicleDetailsPanel from './components/VehicleDetailsPanel';
import { getInitialData, saveVehicles } from './utils/storage';

export default function App() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load from API / local storage
    const loadData = async () => {
      const loadedData = await getInitialData();
      setVehicles(loadedData);
      setIsLoading(false);
    };
    loadData();
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.body.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  };

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleAddNew = () => {
    setSelectedVehicle({
      registration: '',
      makeModel: '',
      pmiDate: '',
      motDate: '',
      taxDate: '',
      insuranceDate: '',
      repairs: []
    });
  };

  const handleClosePanel = () => {
    setSelectedVehicle(null);
  };

  const handleSaveVehicle = (savedVehicle) => {
    let updatedVehicles;
    if (savedVehicle.id) {
      // Edit existing
      updatedVehicles = vehicles.map(v => v.id === savedVehicle.id ? savedVehicle : v);
    } else {
      // Add new
      updatedVehicles = [...vehicles, { ...savedVehicle, id: Date.now().toString() }];
    }
    
    setVehicles(updatedVehicles);
    saveVehicles(updatedVehicles);
    setSelectedVehicle(null);
  };

  const handleDeleteVehicle = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      const updatedVehicles = vehicles.filter(v => v.id !== id);
      setVehicles(updatedVehicles);
      saveVehicles(updatedVehicles);
      setSelectedVehicle(null);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white dark:bg-[#0c0c0f] border-b border-zinc-200 dark:border-zinc-800 shadow-sm sticky top-0 z-20">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-50">
            <Truck className="text-blue-600 dark:text-blue-500" />
            <h1 className="text-xl font-bold tracking-tight">ToughScaff Vehicles</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleAddNew}
              className="hidden md:flex items-center text-sm font-medium bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus size={16} className="mr-1.5" />
              Add Vehicle
            </button>
            <button 
              onClick={toggleDarkMode}
              className="p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="mb-6 flex justify-between items-end md:hidden">
           <button 
              onClick={handleAddNew}
              className="flex items-center text-sm font-medium bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus size={16} className="mr-1.5" />
              Add Vehicle
            </button>
        </div>

        {isLoading ? (
          <div className="py-20 flex justify-center items-center">
            <div className="animate-pulse flex flex-col items-center">
              <Truck size={48} className="text-zinc-300 dark:text-zinc-700 mb-4" />
              <p className="text-zinc-500 font-medium">Loading from Database...</p>
            </div>
          </div>
        ) : (
          <>
            <KpiCards vehicles={vehicles} />
            
            <div className="flex flex-col md:flex-row items-start relative transition-all duration-300">
              <VehicleTable 
                vehicles={vehicles} 
                onSelectVehicle={handleSelectVehicle}
                selectedVehicleId={selectedVehicle?.id}
              />
              
              {selectedVehicle && (
                <VehicleDetailsPanel 
                  vehicle={selectedVehicle}
                  onClose={handleClosePanel}
                  onSave={handleSaveVehicle}
                  onDelete={handleDeleteVehicle}
                />
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
