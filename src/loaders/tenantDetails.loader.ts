import type { LoaderFunctionArgs } from "react-router-dom";
import type { Tenant } from "../types/unitTypes";
import { api } from "../lib/axios";


export async function tenantDetailsLoader({ params }: LoaderFunctionArgs){
    const { data } = await api.get<Tenant>(`/tenant/${params.id}`)
    return data
}