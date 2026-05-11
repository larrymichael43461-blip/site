'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Shipment } from '@/lib/db';
import { Search, Filter, Edit2, Eye, Loader2, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchShipments();
    const interval = setInterval(fetchShipments, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchShipments = async () => {
    try {
      const response = await fetch('/api/shipments');
      if (response.ok) {
        const data = await response.json();
        setShipments(data);
      }
    } catch (error) {
      console.error('Failed to fetch shipments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (trackingId: string, status: string) => {
    try {
      const response = await fetch(`/api/shipments/${trackingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        setEditingId(null);
        fetchShipments();
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const filteredShipments = shipments.filter(shipment => {
    const matchesSearch =
      shipment.trackingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.receiverName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || shipment.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: shipments.length,
    pending: shipments.filter(s => s.status === 'pending').length,
    inTransit: shipments.filter(s => s.status === 'in-transit').length,
    delivered: shipments.filter(s => s.status === 'delivered').length,
  };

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

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-accent" />
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Poppins' }}>
              Admin Dashboard
            </h1>
          </div>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Stats */}
      <section className="bg-card border-b border-border py-8">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Shipments', value: stats.total, color: 'bg-blue-100 text-blue-800' },
              { label: 'Pending', value: stats.pending, color: 'bg-yellow-100 text-yellow-800' },
              { label: 'In Transit', value: stats.inTransit, color: 'bg-purple-100 text-purple-800' },
              { label: 'Delivered', value: stats.delivered, color: 'bg-green-100 text-green-800' },
            ].map((stat, index) => (
              <div key={index} className={`p-4 rounded-lg ${stat.color}`}>
                <p className="text-sm font-semibold">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-border">
        <div className="container space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by tracking ID, sender, or receiver..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 pl-10 pr-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="h-10 px-4 border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="picked-up">Picked Up</option>
                <option value="in-transit">In Transit</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="py-8">
        <div className="container">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-accent" />
            </div>
          ) : filteredShipments.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No shipments found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Tracking ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Sender</th>
                    <th className="text-left py-3 px-4 font-semibold">Receiver</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Price</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredShipments.map((shipment) => (
                    <tr key={shipment.id} className="border-b border-border hover:bg-accent/5 transition-colors">
                      <td className="py-3 px-4 font-semibold text-accent">
                        <Link href={`/track/${shipment.trackingId}`} className="hover:underline">
                          {shipment.trackingId}
                        </Link>
                      </td>
                      <td className="py-3 px-4">{shipment.senderName}</td>
                      <td className="py-3 px-4">{shipment.receiverName}</td>
                      <td className="py-3 px-4">
                        {editingId === shipment.id ? (
                          <select
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            className="h-8 px-2 border border-border rounded bg-background text-xs"
                          >
                            <option value="pending">Pending</option>
                            <option value="picked-up">Picked Up</option>
                            <option value="in-transit">In Transit</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        ) : (
                          <span className={`inline-block px-3 py-1 rounded text-xs font-semibold ${getStatusColor(shipment.status)}`}>
                            {getStatusLabel(shipment.status)}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-semibold">₦{shipment.price.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {editingId === shipment.id ? (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(shipment.trackingId, newStatus)}
                                className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded hover:bg-green-200 transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded hover:bg-gray-200 transition-colors"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => {
                                  setEditingId(shipment.id);
                                  setNewStatus(shipment.status);
                                }}
                                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded hover:bg-blue-200 transition-colors flex items-center gap-1"
                              >
                                <Edit2 className="w-3 h-3" />
                                Edit
                              </button>
                              <Link href={`/track/${shipment.trackingId}`} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded hover:bg-accent/20 transition-colors flex items-center gap-1">
                                <Eye className="w-3 h-3" />
                                View
                              </Link>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
