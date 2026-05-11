'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function CreateShipment() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    senderName: '',
    senderEmail: '',
    senderPhone: '',
    pickupAddress: '',
    receiverName: '',
    receiverEmail: '',
    receiverPhone: '',
    deliveryAddress: '',
    packageSize: 'medium',
    estimatedDistance: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/shipments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          estimatedDistance: parseInt(formData.estimatedDistance),
        }),
      });

      if (!response.ok) throw new Error('Failed to create shipment');

      const shipment = await response.json();
      router.push(`/track/${shipment.trackingId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container flex items-center gap-4 h-16">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Poppins' }}>
            Create Shipment
          </h1>
        </div>
      </div>

      {/* Form */}
      <section className="py-12">
        <div className="container max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded text-destructive text-sm">
                {error}
              </div>
            )}

            {/* Sender Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Sender Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="senderName"
                  placeholder="Sender Name"
                  value={formData.senderName}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
                <input
                  type="email"
                  name="senderEmail"
                  placeholder="Email Address"
                  value={formData.senderEmail}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="senderPhone"
                  placeholder="Phone Number"
                  value={formData.senderPhone}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
              <input
                type="text"
                name="pickupAddress"
                placeholder="Pickup Address"
                value={formData.pickupAddress}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
              />
            </div>

            {/* Receiver Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Receiver Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="receiverName"
                  placeholder="Receiver Name"
                  value={formData.receiverName}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
                <input
                  type="email"
                  name="receiverEmail"
                  placeholder="Email Address"
                  value={formData.receiverEmail}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="receiverPhone"
                  placeholder="Phone Number"
                  value={formData.receiverPhone}
                  onChange={handleChange}
                  required
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
              <input
                type="text"
                name="deliveryAddress"
                placeholder="Delivery Address"
                value={formData.deliveryAddress}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
              />
            </div>

            {/* Package Details */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Package Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  name="packageSize"
                  value={formData.packageSize}
                  onChange={handleChange}
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                >
                  <option value="small">Small (₦500)</option>
                  <option value="medium">Medium (₦1,000)</option>
                  <option value="large">Large (₦1,500)</option>
                </select>
                <input
                  type="number"
                  name="estimatedDistance"
                  placeholder="Distance (km)"
                  value={formData.estimatedDistance}
                  onChange={handleChange}
                  required
                  min="1"
                  className="h-12 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 space-y-3">
              <h3 className="font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Price Summary
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Price:</span>
                  <span>₦{formData.packageSize === 'small' ? '500' : formData.packageSize === 'medium' ? '1,000' : '1,500'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Distance Fee:</span>
                  <span>₦{formData.estimatedDistance ? (parseInt(formData.estimatedDistance) * 10).toLocaleString() : '0'}</span>
                </div>
                <div className="border-t border-accent/20 pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-accent">
                    ₦{formData.estimatedDistance ? (
                      (formData.packageSize === 'small' ? 500 : formData.packageSize === 'medium' ? 1000 : 1500) +
                      (parseInt(formData.estimatedDistance) * 10)
                    ).toLocaleString() : '0'}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-accent-foreground h-12 rounded font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Creating Shipment...' : 'Create Shipment'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
