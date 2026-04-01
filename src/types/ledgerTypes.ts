import type { PaymentMode, UtilityType, AdjustmentReason } from "./ledgerEnums"

export interface RentLedger{
    tenant_id: string,
    tenant_name: string,
    property_name: string,
    unit_name: string,
    balance: string
    is_active: boolean
    last_activity: string
}

export interface RentLedgerDetails{
    tenant_id: string
    unit_id: string
    period: string
    entry_type: string
    amount: string
    balance: string
    reference_id: string
    source_type: string
    description: string
    created_at: string
}

export interface PaymentPayload{
    amount: string,
    payment_mode: PaymentMode,
    paid_on: string   
}

export interface UtilityPayload{
    utility_type: UtilityType,
    period: string,
    amount: string
}

export interface AdjustmentPayload{
    amount: number,
    reason: AdjustmentReason,
    note: string
}