import { Navigate, createBrowserRouter } from "react-router-dom";
import { Layout } from "@/components/layout/Layout/Layout";
import { HomePage } from "@/pages/Home/HomePage";
import { NotFoundPage } from "@/pages/NotFound/NotFoundPage";
import { VehicleDetailsPage } from "@/pages/VehicleDetails/VehicleDetailsPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/vehicles/:vehicleId", element: <VehicleDetailsPage /> },
      { path: "/404", element: <NotFoundPage /> },
      { path: "*", element: <Navigate to="/404" replace /> },
    ],
  },
]);
