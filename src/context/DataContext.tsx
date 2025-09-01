import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Property, Client, Document, Transaction, Booking } from '../types';

interface DataContextType {
  properties: Property[];
  clients: Client[];
  documents: Document[];
  transactions: Transaction[];
  bookings: Booking[];
  addProperty: (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => void;
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void;
  addDocument: (document: Omit<Document, 'id' | 'uploadedAt'>) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  updateClient: (id: string, updates: Partial<Client>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

// Sample data
const sampleProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury 3BHK Apartment',
    address: 'Bandra West, Mumbai',
    area: { carpet: 1200, buildup: 1500 },
    price: 25000000,
    ratePerSqm: 16667,
    floor: 12,
    totalFloors: 25,
    propertyType: 'apartment',
    status: 'available',
    images: ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'],
    ownerId: 'owner1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Premium Villa with Garden',
    address: 'Koregaon Park, Pune',
    area: { carpet: 2800, buildup: 3200, plot: 4000 },
    price: 18000000,
    ratePerSqm: 5625,
    floor: 1,
    totalFloors: 2,
    propertyType: 'villa',
    status: 'booked',
    images: ['https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'],
    ownerId: 'owner2',
    agentId: 'agent1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const sampleClients: Client[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    address: 'Andheri East, Mumbai',
    documents: [],
    registrationNumber: 'MH12345678',
    preferredPropertyType: ['apartment', 'villa'],
    budget: { min: 15000000, max: 30000000 },
    assignedAgent: 'agent1',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 87654 32109',
    address: 'Whitefield, Bangalore',
    documents: [],
    preferredPropertyType: ['apartment'],
    budget: { min: 8000000, max: 15000000 },
    createdAt: new Date(),
  },
];

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [clients, setClients] = useState<Client[]>(sampleClients);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addProperty = (propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProperty: Property = {
      ...propertyData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setProperties(prev => [...prev, newProperty]);
  };

  const addClient = (clientData: Omit<Client, 'id' | 'createdAt'>) => {
    const newClient: Client = {
      ...clientData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    };
    setClients(prev => [...prev, newClient]);
  };

  const addDocument = (documentData: Omit<Document, 'id' | 'uploadedAt'>) => {
    const newDocument: Document = {
      ...documentData,
      id: Math.random().toString(36).substr(2, 9),
      uploadedAt: new Date(),
    };
    setDocuments(prev => [...prev, newDocument]);
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties(prev =>
      prev.map(property =>
        property.id === id
          ? { ...property, ...updates, updatedAt: new Date() }
          : property
      )
    );
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(prev =>
      prev.map(client =>
        client.id === id ? { ...client, ...updates } : client
      )
    );
  };

  return (
    <DataContext.Provider
      value={{
        properties,
        clients,
        documents,
        transactions,
        bookings,
        addProperty,
        addClient,
        addDocument,
        updateProperty,
        updateClient,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};