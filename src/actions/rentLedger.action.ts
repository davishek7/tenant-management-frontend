import type { ActionFunctionArgs } from "react-router-dom";
import type {
  PaymentPayload,
  UtilityPayload,
  AdjustmentPayload,
} from "../types/ledgerTypes";
import type {
  PaymentMode,
  AdjustmentReason,
  UtilityType,
} from "../types/ledgerEnums";
import { api } from "../lib/axios";
import { toast } from "react-toastify";

export async function rentLedgerAction({
  request,
  params,
}: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  try {
    if (intent === "add-payment") {
      const amount = formData.get("amount");
      const payment_mode = formData.get("payment_mode");
      const paid_on = formData.get("paid_on");

      if (
        typeof amount !== "string" ||
        typeof payment_mode !== "string" ||
        typeof paid_on !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: PaymentPayload = {
        amount,
        payment_mode: payment_mode as PaymentMode,
        paid_on,
      };

      const { data } = await api.post(`/tenant/${params.id}/payment`, payload);
      toast.success(data.message);
      return { ok: "add-payment" };
    }
    if (intent === "add-adjustment") {
      const adjustmentAmount = formData.get("adjustmentAmount");
      const reason = formData.get("reason");
      const note = formData.get("note");
      const effect = formData.get("effect");

      if (
        typeof adjustmentAmount !== "string" ||
        typeof reason !== "string" ||
        typeof note !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      let amount = Number(adjustmentAmount);

      if (effect === "DECREASE") {
        amount = -Math.abs(amount);
      } else {
        amount = Math.abs(amount);
      }

      const payload: AdjustmentPayload = {
        amount,
        reason: reason as AdjustmentReason,
        note,
      };

      const { data } = await api.post(
        `/tenant/${params.id}/adjustment`,
        payload,
      );
      toast.success(data.message);
      return { ok: "add-adjustment" };
    }

    if (intent === "add-utility") {
      const utility_type = formData.get("utility_type");
      const period = formData.get("period");
      const amount = formData.get("amount");

      if (
        typeof utility_type !== "string" ||
        typeof period !== "string" ||
        typeof amount !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: UtilityPayload = {
        utility_type: utility_type as UtilityType,
        period,
        amount,
      };

      const { data } = await api.post(`/tenant/${params.id}/utility`, payload);
      toast.success(data.message);
      return { ok: "add-utility" };
    }
  } catch (err: any) {
    const message = err.response?.data?.message;
    toast.error(message);
    return null;
  }
}
