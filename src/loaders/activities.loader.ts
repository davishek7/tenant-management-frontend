import type { LoaderFunctionArgs } from "react-router-dom";
import type { Activity } from "../types/activityTypes";
import { api } from "../lib/axios";


export async function activitiesLoader({ request }: LoaderFunctionArgs){
    const url = new URL(request.url)
    const entity = url.searchParams.get("entity") || "ALL"

    const res = await api.get<Activity[]>(`/activity?entity=${entity}`)
    return {
        activities: res.data,
        entity
    }
}