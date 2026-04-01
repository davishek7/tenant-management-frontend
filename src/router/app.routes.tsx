import type { RouteObject } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import { appLayoutLoader } from "../loaders/app.loader";
import Dashboard from "../pages/app/Dashboard";
import { dashboardLoader } from "../loaders/dashboard.loader";
import Properties from "../pages/app/Properties";
import { propertiesLoader } from "../loaders/properties.loader";
import PropertyDetails from "../pages/app/PropertyDetails";
import { propertyDetailsLoader } from "../loaders/propertyDetails.loader";
import RentLedgers from "../pages/app/RentLedgers";
import { rentLedgersLoader } from "../loaders/rentLedgers.loader";
import Tenants from "../pages/app/Tenants";
import { tenantsLoader } from "../loaders/tenants.loader";
import Expenses from "../pages/app/Expenses";
import { newPropertyAction } from "../actions/newProperty.action";
import UnitDetails from "../pages/app/UnitDetails";
import { unitDetailsLoader } from "../loaders/unitDetails.loader";
import RentLedgerDetails from "../pages/app/RentLedgerDetails";
import { rentLedgerDetailsLoader } from "../loaders/rentLedgersDetails.loader";
import { rentLedgerAction } from "../actions/rentLedger.action";
import UserProfile from "../pages/app/UserProfile";
import { propertyDetailsAction } from "../actions/propertyDetails.action";
import TenantDetails from "../pages/app/TenantDetails";
import { tenantDetailsLoader } from "../loaders/tenantDetails.loader";
import Activities from "../pages/app/Activities";
import { activitiesLoader } from "../loaders/activities.loader";
import { unitDetailsAction } from "../actions/unitDetails.action";
import { tenantDetailsAction } from "../actions/tenantDetails.action";
import { expensesLoader } from "../loaders/expenses.loader";
import { expenseAction } from "../actions/expense.action";

const AppRoutes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    loader: appLayoutLoader,
    children: [
      {
        path: "",
        element: <Dashboard />,
        loader: dashboardLoader,
      },
      {
        path: "profile",
        element: <UserProfile />,
      },
      {
        path: "properties",
        element: <Properties />,
        loader: propertiesLoader,
        action: newPropertyAction,
      },
      {
        path: "properties/:id",
        element: <PropertyDetails />,
        loader: propertyDetailsLoader,
        action: propertyDetailsAction,
      },
      {
        path: "units/:id",
        element: <UnitDetails />,
        loader: unitDetailsLoader,
        action: unitDetailsAction,
      },
      {
        path: "rent-ledgers",
        element: <RentLedgers />,
        loader: rentLedgersLoader,
      },
      {
        path: "tenants/:id/ledger",
        element: <RentLedgerDetails />,
        loader: rentLedgerDetailsLoader,
        action: rentLedgerAction,
      },
      {
        path: "tenants",
        element: <Tenants />,
        loader: tenantsLoader,
      },
      {
        path: "tenants/:id",
        element: <TenantDetails />,
        loader: tenantDetailsLoader,
        action: tenantDetailsAction
      },
      {
        path: "activities",
        element: <Activities />,
        loader: activitiesLoader,
      },
      {
        path: "expenses",
        element: <Expenses />,
        loader: expensesLoader,
        action: expenseAction
      },
      {
        path: "expenses/:id",
        action: expenseAction
      }
    ],
  },
];

export default AppRoutes;
