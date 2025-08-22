import { getAllProperty, RecordModification } from "./propertyTypes";
import { Tenant } from "./tenant.types";

export interface PropertyUnits {
  imagesUrl: string[],
  unitID?: string;
  propertyID: string;
  EWID: string;
  subcategory: string;
  status?: string;
  userID?: string;
  dwelling: Dwelling;
  property?: getAllProperty;
  tenant?: Tenant;
  serviceProvider?: ServiceProvider;
  finacialData?: finacialData;
  maintenance?: Maintenance;
  valuationHistory?: ValuationHistory[];
  maintenanceHistory?: MaintenanceHistory[];
}

interface Dwelling {
  administrativeDwellingNo?: string;
  yearOfConstruction?: string;
  noOfHabitableRooms: string;
  floor?: string;
  multipleFloor: string;
  kitchen?: string;
  surfaceAreaOfDwelling: string;
  dwellingStatus?: string;
  designation: string;
  subcategory: string;
  recordModification?: RecordModification;
}

interface ServiceProvider {
  aceMaintenance: string;
  superiorPlumbing: string;
  liftTech: string;
}

interface finacialData {
  currentRentalIncome: string;
  monthlyRentalIncome: string;
  annualRentalIncome: string;
}

interface Maintenance {
  lastRenovation: string;
  plannedRenovation: string;
  marketValue: string;
}

interface ValuationHistory {
  year: string;
  value: string;
  currency: string;
}

interface MaintenanceHistory {
  year: string;
  description: string;
}