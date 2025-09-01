export interface User {
  id: string;
  email: string;
  name: string;
  role: 'lawyer' | 'builder' | 'agent' | 'client';
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  area: {
    carpet: number;
    buildup: number;
    plot?: number;
  };
  price: number;
  ratePerSqm: number;
  floor: number;
  totalFloors: number;
  propertyType: 'apartment' | 'villa' | 'plot' | 'commercial';
  status: 'available' | 'booked' | 'sold' | 'under-construction';
  images: string[];
  ownerId: string;
  agentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  documents: Document[];
  registrationNumber?: string;
  preferredPropertyType: string[];
  budget: {
    min: number;
    max: number;
  };
  assignedAgent?: string;
  createdAt: Date;
}

export interface Document {
  id: string;
  title: string;
  type: 'sale-deed' | 'lease-license' | 'will' | 'special-case' | 'compliance' | 'other';
  fileName: string;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
  version: number;
  status: 'draft' | 'review' | 'approved' | 'rejected';
  complianceScore?: number;
}

export interface Transaction {
  id: string;
  propertyId: string;
  clientId: string;
  amount: number;
  type: 'booking' | 'payment' | 'registration' | 'stamp-duty';
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
  transactionDate: Date;
}

export interface Booking {
  id: string;
  propertyId: string;
  clientId: string;
  agentId: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  scheduledDate: Date;
  notes?: string;
  createdAt: Date;
}