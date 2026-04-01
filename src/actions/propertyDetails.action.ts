import type { ActionFunctionArgs } from "react-router-dom";
import type { PropertyPayload, UnitPayload } from "../types/propertyTypes";
import { toast } from "react-toastify";
import { api } from "../lib/axios";

export async function propertyDetailsAction({
  request,
  params,
}: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  try {
    if (intent === "edit-property") {
      const name = formData.get("name");
      const address = formData.get("address");

      if (typeof name !== "string" || typeof address !== "string") {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: PropertyPayload = {
        name,
        address,
      };
      const { data } = await api.patch(`/property/${params.id}`, payload);
      toast.success(data.message);
      return { ok: "edit-property" };
    }
    if (intent === "add-unit") {
      const unit_number = formData.get("unit_number");
      const monthly_rent = formData.get("monthly_rent");

      if (typeof unit_number !== "string" || typeof monthly_rent !== "string") {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: UnitPayload = {
        unit_number,
        monthly_rent,
      };

      const { data } = await api.post(`/property/${params.id}/unit`, payload);
      toast.success(data.message);
      return { ok: "add-unit" };
    }
  } catch (err: any) {
    const message = err.response?.data?.message;
    toast.error(message);
    return null;
  }
}
