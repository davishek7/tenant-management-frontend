export type ActivityEntity = "TENANT" | "PROPERTY" | "UNIT" | "LEDGER" | "EXPENSE" | "USER" | "ALL"

export const ACTIVITY_ENTITY_OPTIONS: {
    value: ActivityEntity;
    label: string;
}[] = [
        {value: "ALL", label: "All"},
        { value: "TENANT", label: "Tenant" },
        { value: "PROPERTY", label: "Property" },
        { value: "UNIT", label: "Unit" },
        { value: "LEDGER", label: "Ledger" },
        { value: "EXPENSE", label: "Expense" },
        { value: "USER", label: "User" },
    ];