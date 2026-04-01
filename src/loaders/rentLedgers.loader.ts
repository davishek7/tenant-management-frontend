import type { RentLedger } from '../types/ledgerTypes';
import type { LoaderFunctionArgs } from "react-router-dom";
import { api } from "../lib/axios";


export async function rentLedgersLoader({ request }: LoaderFunctionArgs) {
    const url = new URL(request.url)
    const status = url.searchParams.get("status") || "ACTIVE"

    const res = await api.get<RentLedger[]>(`/rent-ledger?view=${status}`)

    return {
        rentLedgers: res.data,
        status
    }
}