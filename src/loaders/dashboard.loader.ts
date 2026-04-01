import type { LoaderFunctionArgs } from "react-router-dom";
import { api } from "../lib/axios";
import type { Dashboard } from "../types/dashboardTypes";


export async function dashboardLoader(_args: LoaderFunctionArgs){
    const { data } = await api.get<Dashboard>("/stat")
    return data
}