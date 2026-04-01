import type { LoaderFunctionArgs } from "react-router-dom";
import { api } from "../lib/axios";
import type { Property } from "../types/propertyTypes";


export async function propertiesLoader(_args: LoaderFunctionArgs){
    const { data } = await api.get<Property[]>("/property")
    return data
}