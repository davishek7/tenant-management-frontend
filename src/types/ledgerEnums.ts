export type PaymentMode = "CASH" | "UPI" | "BANK";

export const PAYMENT_MODE_OPTIONS: {
    value: PaymentMode;
    label: string;
}[] = [
        { value: "CASH", label: "Cash" },
        { value: "UPI", label: "UPI" },
        { value: "BANK", label: "Bank Transfer" },
    ];

export type UtilityType =
    | "ELECTRICITY"
    | "WATER"
    | "GAS"
    | "INTERNET"
    | "MAINTENANCE";

export const UTILITY_TYPE_OPTIONS: {
    value: UtilityType;
    label: string;
}[] = [
        { value: "ELECTRICITY", label: "Electricity" },
        { value: "WATER", label: "Water" },
        { value: "GAS", label: "Gas" },
        { value: "INTERNET", label: "Internet" },
        { value: "MAINTENANCE", label: "Maintenance" },
    ];

export type AdjustmentReason =
    | "LATE_FEE"
    | "DISCOUNT"
    | "WAIVER"
    | "CORRECTION"
    | "OTHER";

export const ADJUSTMENT_REASON_OPTIONS: {
    value: AdjustmentReason;
    label: string;
}[] = [
        { value: "LATE_FEE", label: "Late Fee" },
        { value: "DISCOUNT", label: "Discount" },
        { value: "WAIVER", label: "Waiver" },
        { value: "CORRECTION", label: "Correction" },
        { value: "OTHER", label: "Other" },
    ];