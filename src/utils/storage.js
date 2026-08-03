import { addDays, subDays } from 'date-fns';

const STORAGE_KEY = 'vehicle_tracker_data';
const API_URL = import.meta.env.VITE_SHEETS_API_URL;

export const getInitialData = async () => {
  if (API_URL) {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        return data;
      }
    } catch (error) {
      console.error('Failed to fetch from Google Sheets, falling back to local storage:', error);
    }
  }

  // Fallback to local storage
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  
  // Return mock data if none exists at all
  return [
    {
      id: '1',
      registration: 'AB12 CDE',
      makeModel: 'Ford Transit',
      pmiDate: addDays(new Date(), 15).toISOString(),
      motDate: addDays(new Date(), 45).toISOString(),
      taxDate: addDays(new Date(), 90).toISOString(),
      insuranceDate: addDays(new Date(), 120).toISOString(),
      repairs: [
        { id: 'r1', date: subDays(new Date(), 10).toISOString(), description: 'Replaced brake pads', cost: 150 }
      ],
      photo: ''
    }
  ];
};

export const saveVehicles = async (vehicles) => {
  // Always save to local storage as a backup
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
  
  if (API_URL) {
    try {
      await fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(vehicles),
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        }
      });
    } catch (error) {
      console.error('Failed to save to Google Sheets:', error);
    }
  }
};
