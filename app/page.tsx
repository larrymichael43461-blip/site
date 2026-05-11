'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Truck, Package, ArrowRight, Search, Container } from 'lucide-react';

export default function Home() {
  const [trackingId, setTrackingId] = useState('');

  const handleTrackShipment = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      window.location.href = `/track/${trackingId.trim()}`;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Truck className="w-6 h-6 text-accent" strokeWidth={2.5} />
            <span className="text-lg font-bold" style={{ fontFamily: 'Poppins' }}>
              LogisticHub
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/gallery" className="hidden sm:block text-foreground hover:text-accent transition-colors">
              Gallery
            </Link>
            <Link href="/create" className="hidden sm:block px-4 py-2 border border-border rounded hover:bg-accent/5 transition-colors">
              Create Shipment
            </Link>
            <Link href="/dashboard" className="hidden sm:block px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded transition-colors">
              Dashboard
            </Link>
            <Link href="/create" className="sm:hidden px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 lg:py-32 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground" style={{ fontFamily: 'Poppins' }}>
                Fast & Reliable<br className="hidden sm:block" />
                <span className="text-accent">Shipment Tracking</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Track your packages in real-time, manage shipments effortlessly, and stay informed every step of the way. Your logistics partner for seamless delivery.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <Link href="/create" className="bg-accent hover:bg-accent/90 text-accent-foreground text-base h-12 px-8 flex items-center gap-2 group shadow-lg hover:shadow-xl transition-all rounded">
                Create Shipment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button onClick={() => document.getElementById('tracking-input')?.focus()} className="text-base h-12 px-8 border border-border rounded hover:bg-accent/5 transition-colors">
                Track Now
              </button>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative w-full max-w-sm aspect-square overflow-hidden rounded-lg border border-accent/20 shadow-lg">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/cargo-ship-M48tw3u7CZXE86PZcvmjBJ.webp"
                alt="Cargo Ship"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Track Section */}
      <section className="bg-card border-t border-border py-16">
        <div className="container max-w-2xl">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                Track Your Shipment
              </h2>
              <p className="text-muted-foreground">
                Enter your tracking ID to see real-time updates
              </p>
            </div>

            <form onSubmit={handleTrackShipment} className="flex gap-3 animate-slide-in-up">
              <input
                id="tracking-input"
                type="text"
                placeholder="Enter tracking ID (e.g., NG-AB12CD34)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="flex-1 h-12 px-4 text-base border border-border rounded bg-background focus:ring-2 focus:ring-accent/50 transition-all"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all rounded"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
              Why Choose LogisticHub?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the future of logistics with our cutting-edge tracking and shipment management platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: 'Air Freight', desc: 'Fast international shipping with our global air cargo network', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/cargo-airplane-Y4dFHzXEisbGA8SvL5VDe2.webp' },
              { icon: Package, title: 'Container Shipping', desc: 'Reliable maritime transport for bulk cargo and containers', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/shipping-containers-ZX6VpBdntLi43ZfpDmwci8.webp' },
              { icon: Search, title: 'Warehousing', desc: 'Modern storage facilities with complete inventory management', image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/logistics-warehouse-2Wyb3jthz5gTVN7NeBNqM6.webp' },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-card border border-border rounded-lg overflow-hidden card-hover animate-fade-in" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                  <div className="h-40 overflow-hidden bg-muted">
                    <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-accent" />
                      <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Poppins' }}>
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-accent" />
              <span className="font-bold" style={{ fontFamily: 'Poppins' }}>
                LogisticHub
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 LogisticHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
