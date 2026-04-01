export interface PropertyPayload{
    name: string,
    address: string
}

export interface Property{
    id: string,
    name: string,
    address: string,
    owner_id: string
    unit_count: number
    occupied: number
    vacant: number
    expense_count: number
    total_rent: number
}

export interface UnitPayload{
    unit_number: string,
    monthly_rent: string
}

export interface Unit {
    id: string,
    property_id: string,
    unit_number: string,
    monthly_rent: number,
    is_occupied: boolean,
    created_at: string,
    updated_at: string
}