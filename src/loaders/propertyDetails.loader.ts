import type { LoaderFunctionArgs } from "react-router-dom";
import type { Property, Unit } from "../types/propertyTypes";
import type { Expense } from "../types/expenseTypes";
import { api } from "../lib/axios";


export async function propertyDetailsLoader({ params }: LoaderFunctionArgs){
    const [propertyRes, unitsRes, expenseRes] = await Promise.all([
        api.get<Property>(`/property/${params.id}`),
        api.get<Unit[]>(`/property/${params.id}/unit`),
        api.get<Expense[]>(`/property/${params.id}/expense`)
    ])

    return {
        property: propertyRes.data,
        units: unitsRes.data,
        expenses: expenseRes.data
    }
}