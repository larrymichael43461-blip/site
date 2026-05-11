'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Phone, Package, Clock, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { Shipment } from '@/lib/db';
import TrackingMap from '@/components/TrackingMap';

export default function TrackShipment({ params }: { params: { id: string } }) {
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchShipment = async () => {
      try {
        const response = await fetch(`/api/shipments/${params.id}`);
        if (!response.ok) throw new Error('Shipment not found');
        const data = await response.json();
        setShipment(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch shipment');
      } finally {
        setLoading(false);
      }
    };

    fetchShipment();
    const interval = setInterval(fetchShipment, 5000);
    return () => clearInterval(interval);
  }, [params.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'picked-up':
        return 'bg-blue-100 text-blue-800';
      case 'in-transit':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const statusSteps = [
    { status: 'pending', label: 'Pending', icon: Clock },
    { status: 'picked-up', label: 'Picked Up', icon: Package },
    { status: 'in-transit', label: 'In Transit', icon: MapPin },
    { status: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-accent" />
          <p className="text-muted-foreground">Loading shipment details...</p>
        </div>
      </div>
    );
  }

  if (error || !shipment) {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-card border-b border-border">
          <div className="container flex items-center gap-4 h-16">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Poppins' }}>
              Track Shipment
            </h1>
          </div>
        </div>
        <div className="container py-12">
          <div className="p-6 bg-destructive/10 border border-destructive/20 rounded text-destructive">
            {error || 'Shipment not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: 'Poppins' }}>
                {shipment.trackingId}
              </h1>
              <p className="text-sm text-muted-foreground">Created {new Date(shipment.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded font-semibold text-sm ${getStatusColor(shipment.status)}`}>
            {getStatusLabel(shipment.status)}
          </div>
        </div>
      </div>

      {/* Map */}
      <section className="bg-card border-b border-border">
        <div className="h-96 bg-muted">
          <TrackingMap shipment={shipment} />
        </div>
      </section>

      {/* Status Timeline */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Poppins' }}>
            Shipment Status
          </h2>

          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = statusSteps.findIndex(s => s.status === shipment.status) >= index;
              const isCurrent = step.status === shipment.status;

              return (
                <div key={step.status} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isCompleted ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {index < statusSteps.length - 1 && (
                      <div className={`w-1 h-12 mt-2 ${isCompleted ? 'bg-accent' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className={`font-semibold ${isCurrent ? 'text-accent' : 'text-foreground'}`} style={{ fontFamily: 'Poppins' }}>
                      {step.label}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {isCurrent ? 'Current status' : isCompleted ? 'Completed' : 'Pending'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-12 bg-card border-t border-border">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sender */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Sender Information
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-semibold">{shipment.senderName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {shipment.senderEmail}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {shipment.senderPhone}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Pickup Address</p>
                  <p className="font-semibold flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {shipment.pickupAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Receiver */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Receiver Information
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-semibold">{shipment.receiverName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {shipment.receiverEmail}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-semibold flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {shipment.receiverPhone}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Delivery Address</p>
                  <p className="font-semibold flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {shipment.deliveryAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div className="mt-8 pt-8 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Package Size</p>
              <p className="font-semibold capitalize">{shipment.packageSize}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Distance</p>
              <p className="font-semibold">{shipment.estimatedDistance} km</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="font-semibold text-accent">₦{shipment.price.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Updated</p>
              <p className="font-semibold text-xs">{new Date(shipment.updatedAt).toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
