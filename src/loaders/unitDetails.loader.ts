import type { LoaderFunctionArgs } from "react-router-dom";
import type { UnitDetails, Tenant } from "../types/unitTypes";
import { api } from "../lib/axios";


export async function unitDetailsLoader({ params }: LoaderFunctionArgs) {
  const unitRes = await api.get<UnitDetails>(`/unit/${params.id}`)

  let tenant: Tenant | null = null

  try {
    const tenantRes = await api.get<Tenant>(`/unit/${params.id}/tenant`)
    tenant = tenantRes.data
  } catch (err: any) {
    if (err.response?.status !== 404) {
      throw err // real error
    }
  }

  return {
    unit: unitRes.data,
    tenant
  }
}
