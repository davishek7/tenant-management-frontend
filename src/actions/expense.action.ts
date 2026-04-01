import type { ActionFunctionArgs } from "react-router-dom";
import type { ExpensePayload } from "../types/expenseTypes";
import { toast } from "react-toastify";
import { api } from "../lib/axios";

export async function expenseAction({ request, params }: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  try {
    if (intent === "add-expense") {
      const title = formData.get("title");
      const amount = formData.get("amount");
      const expense_date = formData.get("expense_date");
      const remarks = formData.get("remarks");

      if (
        typeof title !== "string" ||
        typeof amount !== "string" ||
        typeof expense_date !== "string" ||
        typeof remarks !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: ExpensePayload = {
        title,
        amount,
        expense_date,
        remarks,
      };

      const { data } = await api.post(
        `/property/${formData.get("property_id")}/expense`,
        payload,
      );
      toast.success(data.message);
      return { ok: "add-expense" };
    }
    if (intent === "edit-expense") {
      const title = formData.get("title");
      const amount = formData.get("amount");
      const expense_date = formData.get("expense_date");
      const remarks = formData.get("remarks");

      if (
        typeof title !== "string" ||
        typeof amount !== "string" ||
        typeof expense_date !== "string" ||
        typeof remarks !== "string"
      ) {
        throw new Response("Invalid form data", { status: 400 });
      }

      const payload: ExpensePayload = {
        title,
        amount,
        expense_date,
        remarks,
      };

      const { data } = await api.patch(
        `/expense/${params.id}`,
        payload,
      );
      toast.success(data.message);
      return { ok: "edit-expense" };
    }
  } catch (err: any) {
    const message = err.response?.data?.message;
    toast.error(message);
    return null;
  }
}
