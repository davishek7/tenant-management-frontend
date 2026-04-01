import type { LoaderFunctionArgs } from "react-router-dom";
import type { Tenant } from "../types/unitTypes";
import { api } from "../lib/axios";


export async function tenantsLoader({ request }: LoaderFunctionArgs) {
    const url = new URL(request.url)
    const status = url.searchParams.get("status") || "ACTIVE"

    const res = await api.get<Tenant[]>(`/tenant?view=${status}`)
    return {
        tenants: res.data,
        status
    }
}