import type { ActionFunctionArgs } from "react-router-dom";
import type { UnitPayload } from "../types/propertyTypes";
import type { TenantPayload } from "../types/unitTypes";
import { toast } from "react-toastify";
import { api } from "../lib/axios";

export async function unitDetailsAction({
  request,
  params,
}: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  try {
    if (intent === "edit-unit") {
      const unit_number = formData.get("unit_number");
      const monthly_rent = formData.get("monthly_rent");

      if (typeof unit_number !== "string" || typeof monthly_rent !== "string") {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: UnitPayload = {
        unit_number,
        monthly_rent,
      };
      const { data } = await api.patch(`/unit/${params.id}`, payload);
      toast.success(data.message);
      return { ok: "edit-unit" };
    }
    if (intent === "add-tenant") {
      const name = formData.get("name");
      const phone = formData.get("phone");
      const move_in_date = formData.get("move_in_date");
      const deposit_amount = formData.get("deposit_amount");

      if (
        typeof name !== "string" ||
        typeof phone !== "string" ||
        typeof move_in_date !== "string" ||
        typeof deposit_amount !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: TenantPayload = {
        name,
        phone,
        move_in_date,
        deposit_amount,
      };
      const { data } = await api.post(`/unit/${params.id}/tenant`, payload);
      toast.success(data.message);
      return {ok: "add-tenant" };
    }
  } catch (err: any) {
    const message = err.response?.data?.message;
    toast.error(message);
    return null;
  }
}
