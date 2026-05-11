import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation } from "wouter";
import { useState } from "react";
import { ArrowLeft, Package, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface ShipmentFormData {
  senderName: string;
  senderPhone: string;
  pickupAddress: string;
  receiverName: string;
  receiverPhone: string;
  deliveryAddress: string;
  packageSize: "small" | "medium" | "large";
  estimatedDistance: string;
}

const generateTrackingId = (): string => {
  const prefix = "NG";
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  
  let id = prefix + "-";
  for (let i = 0; i < 2; i++) {
    id += letters[Math.floor(Math.random() * letters.length)];
  }
  for (let i = 0; i < 8; i++) {
    id += numbers[Math.floor(Math.random() * numbers.length)];
  }
  
  return id;
};

const calculatePrice = (packageSize: string, distance: number): number => {
  const basePrices: Record<string, number> = {
    small: 500,
    medium: 1000,
    large: 1500,
  };

  const basePrice = basePrices[packageSize] || 500;
  const distanceFee = distance * 10;
  
  return basePrice + distanceFee;
};

export default function CreateShipment() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successData, setSuccessData] = useState<{
    trackingId: string;
    price: number;
  } | null>(null);

  const [formData, setFormData] = useState<ShipmentFormData>({
    senderName: "",
    senderPhone: "",
    pickupAddress: "",
    receiverName: "",
    receiverPhone: "",
    deliveryAddress: "",
    packageSize: "medium",
    estimatedDistance: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      packageSize: value as "small" | "medium" | "large",
    }));
  };

  const validateForm = (): boolean => {
    if (
      !formData.senderName ||
      !formData.senderPhone ||
      !formData.pickupAddress ||
      !formData.receiverName ||
      !formData.receiverPhone ||
      !formData.deliveryAddress ||
      !formData.estimatedDistance
    ) {
      toast.error("Please fill in all fields");
      return false;
    }

    const distance = parseFloat(formData.estimatedDistance);
    if (isNaN(distance) || distance <= 0) {
      toast.error("Please enter a valid distance");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const trackingId = generateTrackingId();
      const distance = parseFloat(formData.estimatedDistance);
      const price = calculatePrice(formData.packageSize, distance);

      const shipmentData = {
        trackingId,
        ...formData,
        estimatedDistance: distance,
        price,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const existingShipments = JSON.parse(
        localStorage.getItem("shipments") || "[]"
      );
      existingShipments.push(shipmentData);
      localStorage.setItem("shipments", JSON.stringify(existingShipments));

      setSuccessData({ trackingId, price });
      setSuccess(true);

      toast.success("Shipment created successfully!");
    } catch (error) {
      toast.error("Failed to create shipment");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTracking = () => {
    if (successData) {
      setLocation(`/track-shipment/${successData.trackingId}`);
    }
  };

  if (success && successData) {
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

        {/* Success Message */}
        <div className="container py-20">
          <div className="max-w-md mx-auto space-y-8 text-center">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl animate-pulse" />
                <CheckCircle className="w-24 h-24 text-accent relative" strokeWidth={1} />
              </div>
            </div>

            <div className="space-y-4">
              <h1
                className="text-4xl font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Shipment Created!
              </h1>
              <p className="text-lg text-muted-foreground">
                Your shipment has been successfully created and is ready for pickup.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Tracking ID</p>
                <p
                  className="text-2xl font-bold text-accent font-mono"
                  style={{ fontFamily: "Poppins" }}
                >
                  {successData.trackingId}
                </p>
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <p className="text-sm text-muted-foreground">Estimated Cost</p>
                <p
                  className="text-3xl font-bold text-foreground"
                  style={{ fontFamily: "Poppins" }}
                >
                  ₦{successData.price.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <Button
                onClick={handleViewTracking}
                className="bg-accent hover:bg-accent/90 text-accent-foreground h-12"
              >
                View Tracking Details
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSuccess(false);
                  setFormData({
                    senderName: "",
                    senderPhone: "",
                    pickupAddress: "",
                    receiverName: "",
                    receiverPhone: "",
                    deliveryAddress: "",
                    packageSize: "medium",
                    estimatedDistance: "",
                  });
                }}
              >
                Create Another Shipment
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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

      {/* Form Section */}
      <div className="container py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1
              className="text-4xl font-bold text-foreground"
              style={{ fontFamily: "Poppins" }}
            >
              Create New Shipment
            </h1>
            <p className="text-lg text-muted-foreground">
              Fill in the details below to create a new shipment
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Sender Information */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-6">
              <h2
                className="text-xl font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Sender Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="senderName">Full Name *</Label>
                  <Input
                    id="senderName"
                    name="senderName"
                    placeholder="John Doe"
                    value={formData.senderName}
                    onChange={handleInputChange}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="senderPhone">Phone Number *</Label>
                  <Input
                    id="senderPhone"
                    name="senderPhone"
                    placeholder="+234 (0) 123 456 7890"
                    value={formData.senderPhone}
                    onChange={handleInputChange}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickupAddress">Pickup Address *</Label>
                <Input
                  id="pickupAddress"
                  name="pickupAddress"
                  placeholder="123 Main Street, Lagos, Nigeria"
                  value={formData.pickupAddress}
                  onChange={handleInputChange}
                  className="h-10"
                />
              </div>
            </div>

            {/* Receiver Information */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-6">
              <h2
                className="text-xl font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Receiver Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="receiverName">Full Name *</Label>
                  <Input
                    id="receiverName"
                    name="receiverName"
                    placeholder="Jane Smith"
                    value={formData.receiverName}
                    onChange={handleInputChange}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receiverPhone">Phone Number *</Label>
                  <Input
                    id="receiverPhone"
                    name="receiverPhone"
                    placeholder="+234 (0) 123 456 7890"
                    value={formData.receiverPhone}
                    onChange={handleInputChange}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryAddress">Delivery Address *</Label>
                <Input
                  id="deliveryAddress"
                  name="deliveryAddress"
                  placeholder="456 Oak Avenue, Abuja, Nigeria"
                  value={formData.deliveryAddress}
                  onChange={handleInputChange}
                  className="h-10"
                />
              </div>
            </div>

            {/* Package Details */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-6">
              <h2
                className="text-xl font-bold text-foreground"
                style={{ fontFamily: "Poppins" }}
              >
                Package Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="packageSize">Package Size *</Label>
                  <Select value={formData.packageSize} onValueChange={handleSelectChange}>
                    <SelectTrigger id="packageSize" className="h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (0-5kg)</SelectItem>
                      <SelectItem value="medium">Medium (5-15kg)</SelectItem>
                      <SelectItem value="large">Large (15kg+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estimatedDistance">Estimated Distance (km) *</Label>
                  <Input
                    id="estimatedDistance"
                    name="estimatedDistance"
                    type="number"
                    placeholder="50"
                    value={formData.estimatedDistance}
                    onChange={handleInputChange}
                    className="h-10"
                    min="1"
                    step="0.1"
                  />
                </div>
              </div>

              {formData.estimatedDistance && (
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Estimated Cost</p>
                  <p
                    className="text-2xl font-bold text-accent"
                    style={{ fontFamily: "Poppins" }}
                  >
                    ₦{calculatePrice(formData.packageSize, parseFloat(formData.estimatedDistance)).toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground h-12"
              >
                {loading ? "Creating..." : "Create Shipment"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation("/")}
                className="h-12"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
