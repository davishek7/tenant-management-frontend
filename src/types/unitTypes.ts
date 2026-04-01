export interface Tenant {
  id: string;
  unit_id: string;
  name: string;
  phone: string;
  move_in_date: string;
  deposit_amount: string;
  is_active: boolean;
  vacated_on: string;
  property_name: string;
  unit_name: string;
}

export interface UnitDetails {
  id: string;
  property_id: string;
  unit_number: string;
  monthly_rent: string;
  is_occupied: boolean;
  created_at: string;
  updated_at: string;
}

export interface TenantPayload {
  name: string;
  phone: string;
  move_in_date: string;
  deposit_amount: string;
}
