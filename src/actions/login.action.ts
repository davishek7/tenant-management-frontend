import type { ActionFunctionArgs } from "react-router-dom";
import { redirect } from "react-router-dom";
import type { LoginPayload } from "../types/authTypes";
import { authApi } from "../lib/auth";
import { toast } from "react-toastify";


export async function loginAction({ request }: ActionFunctionArgs) {
    const formData = await request.formData()

    const email = formData.get("email")
    const password = formData.get("password")

    if (typeof email !== "string" || typeof password !== "string") {
        throw new Response("Invalid form data", { status: 400 })
    }

    const payload: LoginPayload = {
        email,  
        password
    }

    try{
        const { data } = await authApi.login(payload)
        toast.success(data.message)
        return redirect("/")
    }
    catch(err: any){
        const message = err.response?.data?.message
        toast.error(message)
        return null
    }
}