import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CreateShipment from "./pages/CreateShipment";
import TrackShipment from "./pages/TrackShipment";
import Gallery from "./pages/Gallery";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/create-shipment"} component={CreateShipment} />
      <Route path={"/track-shipment"} component={TrackShipment} />
      <Route path={"/track-shipment/:trackingId"} component={TrackShipment} />
      <Route path={"/gallery"} component={Gallery} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
