import type { LoaderFunctionArgs } from "react-router-dom";
import { api } from "../lib/axios";
import type { Expense } from "../types/expenseTypes";
import type { Property } from "../types/propertyTypes";

export async function expensesLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const propertyId = url.searchParams.get("property_id");

  const [propertyRes, expenseRes] = await Promise.all([
    api.get<Property[]>("/property"),
    api.get<Expense[]>("/expense", {
      params: propertyId ? { property_id: propertyId } : {},
    }),
  ]);

  return {
    properties: propertyRes.data,
    expenses: expenseRes.data,
    selectedPropertyId: propertyId
  };
}
