import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft, Ship, Plane, Container, Warehouse } from "lucide-react";

export default function Gallery() {
  const [, setLocation] = useLocation();

  const galleryItems = [
    {
      id: 1,
      title: "Cargo Ship",
      description: "Modern cargo vessel with stacked shipping containers",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/cargo-ship-M48tw3u7CZXE86PZcvmjBJ.webp",
      icon: Ship,
      category: "Maritime"
    },
    {
      id: 2,
      title: "Cargo Airplane",
      description: "Large freighter aircraft for international air freight",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/cargo-airplane-Y4dFHzXEisbGA8SvL5VDe2.webp",
      icon: Plane,
      category: "Air Freight"
    },
    {
      id: 3,
      title: "Shipping Containers",
      description: "Stacked containers at modern logistics terminal",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/shipping-containers-ZX6VpBdntLi43ZfpDmwci8.webp",
      icon: Container,
      category: "Container Terminal"
    },
    {
      id: 4,
      title: "Logistics Warehouse",
      description: "State-of-the-art warehouse with organized storage and forklifts",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663625944417/7gC4YJVez97m4n5A7EStHm/logistics-warehouse-2Wyb3jthz5gTVN7NeBNqM6.webp",
      icon: Warehouse,
      category: "Warehousing"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Container className="w-6 h-6 text-accent" strokeWidth={2.5} />
            <span className="text-lg font-bold" style={{ fontFamily: "Poppins" }}>
              LogisticHub
            </span>
          </div>
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back Home
          </Button>
        </div>
      </nav>

      {/* Gallery Header */}
      <section className="bg-card border-b border-border py-12">
        <div className="container">
          <div className="space-y-4">
            <h1
              className="text-4xl font-bold text-foreground"
              style={{ fontFamily: "Poppins" }}
            >
              Logistics Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our comprehensive logistics operations across maritime, air freight, container terminals, and warehousing
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group overflow-hidden rounded-lg border border-border bg-card card-hover animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden bg-muted h-64 sm:h-80">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 w-full">
                      <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded text-sm font-semibold mb-2" style={{ fontFamily: "Poppins" }}>
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Icon className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3
                        className="text-xl font-bold text-foreground"
                        style={{ fontFamily: "Poppins" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card border-t border-border py-16">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Global Routes", value: "150+" },
              { label: "Containers Handled", value: "10M+" },
              { label: "Warehouses", value: "500+" },
              { label: "Daily Shipments", value: "50K+" }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p
                  className="text-3xl font-bold text-accent"
                  style={{ fontFamily: "Poppins" }}
                >
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-8 sm:p-12 text-center space-y-6">
          <h2
            className="text-3xl font-bold text-foreground"
            style={{ fontFamily: "Poppins" }}
          >
            Ready to Ship?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of businesses that trust LogisticHub for their shipping and logistics needs
          </p>
          <Button
            onClick={() => setLocation("/create-shipment")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8 inline-flex items-center gap-2"
          >
            Create Your First Shipment
          </Button>
        </div>
      </section>
    </div>
  );
}
