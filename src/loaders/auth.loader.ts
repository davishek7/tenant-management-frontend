import { publicApi } from './../lib/axios';
import { redirect } from "react-router-dom";
import type { LoaderFunctionArgs } from "react-router-dom";


export async function authLayoutLoader(_args: LoaderFunctionArgs) {
    try{
        await publicApi.get("/user/me")
        return redirect("/")
    } catch {
        return null
    }
}