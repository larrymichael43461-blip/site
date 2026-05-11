// In-memory database for shipments
export interface Shipment {
  id: string;
  trackingId: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  pickupAddress: string;
  receiverName: string;
  receiverEmail: string;
  receiverPhone: string;
  deliveryAddress: string;
  packageSize: 'small' | 'medium' | 'large';
  estimatedDistance: number;
  price: number;
  status: 'pending' | 'picked-up' | 'in-transit' | 'delivered';
  latitude: number;
  longitude: number;
  createdAt: string;
  updatedAt: string;
}

// Simulated database
let shipments: Shipment[] = [
  {
    id: '1',
    trackingId: 'NG-AB12CD34',
    senderName: 'John Doe',
    senderEmail: 'john.doe@example.com',
    senderPhone: '+234 (0) 123 456 7890',
    pickupAddress: '123 Main Street, Lagos, Nigeria',
    receiverName: 'Jane Smith',
    receiverEmail: 'jane.smith@example.com',
    receiverPhone: '+234 (0) 987 654 3210',
    deliveryAddress: '456 Oak Avenue, Abuja, Nigeria',
    packageSize: 'medium',
    estimatedDistance: 50,
    price: 1500,
    status: 'in-transit',
    latitude: 6.5244,
    longitude: 3.3792,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const db = {
  shipments: {
    getAll: () => shipments,
    getById: (id: string) => shipments.find(s => s.id === id),
    getByTrackingId: (trackingId: string) => shipments.find(s => s.trackingId === trackingId),
    create: (shipment: Omit<Shipment, 'id' | 'createdAt' | 'updatedAt'>) => {
      const newShipment: Shipment = {
        ...shipment,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      shipments.push(newShipment);
      return newShipment;
    },
    update: (id: string, updates: Partial<Shipment>) => {
      const index = shipments.findIndex(s => s.id === id);
      if (index === -1) return null;
      shipments[index] = {
        ...shipments[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      return shipments[index];
    },
    updateStatus: (id: string, status: Shipment['status']) => {
      return db.shipments.update(id, { status });
    },
    updateLocation: (id: string, latitude: number, longitude: number) => {
      return db.shipments.update(id, { latitude, longitude });
    },
  },
};
