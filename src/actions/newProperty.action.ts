import type { ActionFunctionArgs } from "react-router-dom";
import type { PropertyPayload } from "../types/propertyTypes";
import { toast } from "react-toastify";
import { api } from "../lib/axios";


export async function newPropertyAction({ request }: ActionFunctionArgs){
    const formData = await request.formData()

    const name = formData.get("name")
    const address = formData.get("address")

    if (typeof name !== "string" || typeof address !== "string")
    {
        throw new Response("Invalid form data", { status: 400 })
    }

    const payload: PropertyPayload = {
        name,
        address
    }

    try{
        const {data} = await api.post("/property/", payload)
        toast.success(data.message)
        return {ok: "add-property"}
    }    catch(err: any){
        const message = err.response?.data?.message
        toast.error(message)
        return null
    }
}

