export interface UnitData {
  unitId: string;
  unitType: string;
  Floor: string;
  Area: string;
  Rooms: string;
}
export interface BuildingData {
  buildingId: string;
  floor: string;
  houseNumber: string;
  street: string;
}
export interface Tenant {
  tenantID: string;
  profile: string;
  fullName: string;
  property:string
  email: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expiring' | 'Terminated';
}
