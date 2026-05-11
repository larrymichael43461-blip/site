import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation, useParams } from "wouter";
import { useState, useEffect } from "react";
import { Package, Truck, ArrowLeft, Search, MapPin, Phone, User } from "lucide-react";
import { toast } from "sonner";

interface Shipment {
  trackingId: string;
  senderName: string;
  senderPhone: string;
  pickupAddress: string;
  receiverName: string;
  receiverPhone: string;
  deliveryAddress: string;
  packageSize: string;
  estimatedDistance: number;
  price: number;
  status: string;
  createdAt: string;
}

const getStatusColor = (status: string): string => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    case "picked-up":
      return "bg-blue-100 text-blue-800 border-blue-300";
    case "in-transit":
      return "bg-purple-100 text-purple-800 border-purple-300";
    case "delivered":
      return "bg-green-100 text-green-800 border-green-300";
    default:
      return "bg-gray-100 text-gray-800 border-gray-300";
  }
};

const getStatusSteps = (status: string): Array<{ name: string; completed: boolean }> => {
  const steps = [
    { name: "Pending", completed: false },
    { name: "Picked Up", completed: false },
    { name: "In Transit", completed: false },
    { name: "Delivered", completed: false },
  ];

  const statusMap: Record<string, number> = {
    pending: 0,
    "picked-up": 1,
    "in-transit": 2,
    delivered: 3,
  };

  const completedIndex = statusMap[status] || 0;
  for (let i = 0; i <= completedIndex; i++) {
    steps[i].completed = true;
  }

  return steps;
};

export default function TrackShipment() {
  const [, setLocation] = useLocation();
  const params = useParams();
  const initialTrackingId = params.trackingId || "";

  const [searchId, setSearchId] = useState(initialTrackingId);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(!!initialTrackingId);
  const [searched, setSearched] = useState(!!initialTrackingId);

  useEffect(() => {
    if (initialTrackingId) {
      handleSearch(initialTrackingId);
    }
  }, [initialTrackingId]);

  const handleSearch = (trackingId: string) => {
    if (!trackingId.trim()) {
      toast.error("Please enter a tracking ID");
      return;
    }

    setLoading(true);
    setSearched(true);

    try {
      const shipments = JSON.parse(localStorage.getItem("shipments") || "[]");
      const found = shipments.find(
        (s: Shipment) => s.trackingId.toLowerCase() === trackingId.trim().toLowerCase()
      );

      if (found) {
        setShipment(found);
      } else {
        setShipment(null);
        toast.error("Shipment not found");
      }
    } catch (error) {
      toast.error("Error searching for shipment");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchId);
  };

  const steps = shipment ? getStatusSteps(shipment.status) : [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-accent" strokeWidth={2.5} />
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

      {/* Search Section */}
      <div className="bg-card border-b border-border py-8">
        <div className="container max-w-2xl">
          <div className="space-y-4">
            <h1
              className="text-3xl font-bold text-foreground"
              style={{ fontFamily: "Poppins" }}
            >
              Track Your Shipment
            </h1>
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                placeholder="Enter tracking ID (e.g., NG-AB12CD34)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="flex-1 h-12 text-base"
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8 flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {loading ? "Searching..." : "Search"}
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="container py-12">
        {searched && loading && (
          <div className="max-w-2xl mx-auto text-center py-12">
            <div className="animate-spin inline-block">
              <Package className="w-8 h-8 text-accent" />
            </div>
            <p className="mt-4 text-muted-foreground">Searching...</p>
          </div>
        )}

        {searched && !loading && !shipment && (
          <div className="max-w-2xl mx-auto text-center py-12 space-y-4">
            <Package className="w-12 h-12 text-muted-foreground mx-auto opacity-50" />
            <h2
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "Poppins" }}
            >
              Shipment Not Found
            </h2>
            <p className="text-muted-foreground">
              We couldn't find a shipment with that tracking ID. Please check and try again.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchId("");
                setShipment(null);
                setSearched(false);
              }}
            >
              Try Another Search
            </Button>
          </div>
        )}

        {shipment && (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Tracking ID and Status */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tracking ID</p>
                  <p
                    className="text-2xl font-bold text-accent font-mono"
                    style={{ fontFamily: "Poppins" }}
                  >
                    {shipment.trackingId}
                  </p>
                </div>
                <div
                  className={`px-4 py-2 rounded-lg border font-semibold text-center ${getStatusColor(
                    shipment.status
                  )}`}
                  style={{ fontFamily: "Poppins" }}
                >
                  {shipment.status === "picked-up"
                    ? "Picked Up"
                    : shipment.status === "in-transit"
                    ? "In Transit"
                    : shipment.status.charAt(0).toUpperCase() +
                      shipment.status.slice(1)}
                </div>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2
                className="text-lg font-bold text-foreground mb-6"
                style={{ fontFamily: "Poppins" }}
              >
                Shipment Progress
              </h2>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        step.completed
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.completed ? "✓" : index + 1}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`font-semibold ${
                          step.completed ? "text-foreground" : "text-muted-foreground"
                        }`}
                        style={{ fontFamily: "Poppins" }}
                      >
                        {step.name}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-0.5 h-8 ml-4 ${
                          step.completed ? "bg-accent" : "bg-border"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Sender Information */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <h2
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Sender Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="text-foreground font-medium">{shipment.senderName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium">{shipment.senderPhone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Pickup Address</p>
                    <p className="text-foreground font-medium">{shipment.pickupAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Receiver Information */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <h2
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Receiver Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="text-foreground font-medium">{shipment.receiverName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium">{shipment.receiverPhone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Delivery Address</p>
                    <p className="text-foreground font-medium">{shipment.deliveryAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2
                className="text-lg font-bold text-foreground mb-4"
                style={{ fontFamily: "Poppins" }}
              >
                Package Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Package Size</p>
                  <p className="font-semibold text-foreground capitalize">
                    {shipment.packageSize}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Distance</p>
                  <p className="font-semibold text-foreground">
                    {shipment.estimatedDistance} km
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Cost</p>
                  <p className="font-semibold text-accent">
                    ₦{shipment.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() => setLocation("/create-shipment")}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground h-12"
              >
                Create New Shipment
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchId("");
                  setShipment(null);
                  setSearched(false);
                }}
                className="flex-1 h-12"
              >
                Track Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
