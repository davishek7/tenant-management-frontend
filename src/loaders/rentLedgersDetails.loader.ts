import type { LoaderFunctionArgs } from "react-router-dom";
import type { RentLedgerDetails } from "../types/ledgerTypes";
import type { Tenant } from "../types/unitTypes";
import { api } from "../lib/axios";


export async function rentLedgerDetailsLoader({ params }: LoaderFunctionArgs){
    const [ledgerRes, tenantRes] = await Promise.all([
        api.get<RentLedgerDetails[]>(`/rent-ledger/tenant/${params.id}`),
        api.get<Tenant>(`/tenant/${params.id}`)
    ])

    return {
        tenant: tenantRes.data,
        ledgerEntries: ledgerRes.data
    }
}