import { publicApi } from "../lib/axios";
import { redirect } from "react-router-dom";
import type { LoaderFunctionArgs } from "react-router-dom";


export async function appLayoutLoader(_args: LoaderFunctionArgs) {
    try{
        const { data } = await publicApi.get("/user/me")
        return data
    } catch {
        return redirect("/auth/login")
    }
}