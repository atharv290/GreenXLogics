import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignUp";
import ShipperDashboard from "./pages/ShipperDashboard";
import TransporterDashboard from "./pages/TransporterDashboard";
import AIMatchingView from "./pages/AIMatchingView";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import AllShipments from "./pages/AllShipments";
import AllTrucks from "./pages/AllFleets";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/shipper",
    element: (
      <ProtectedRoute allowedRole="shipper">
        <ShipperDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/shipper/shipments",
    element: <AllShipments />,
  },
  {
    path: "/transporter",
    element: (
      <ProtectedRoute allowedRole="transporter">
        <TransporterDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/transporter/trucks",
    element: <AllTrucks />,
  },
  {
    path: "/ai-matching",
    element: (
      <ProtectedRoute>
        <AIMatchingView />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
