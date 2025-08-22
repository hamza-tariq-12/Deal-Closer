export interface RecordModification {
  createDate: string;
  updateDate: string;
}

export interface Dwelling {
  administrativeDwellingNo?: string;
  yearOfConstruction?: string;
  noOfHabitableRooms: string;
  floor: string;
  multipleFloor: string;
  kitchen?: string;
  surfaceAreaOfDwelling: string;
  dwellingStatus?: string;
  designation: string;
  subcategory: string;
  recordModification?: RecordModification;
}

export interface FloorData {
  EWID?: string;
  subcategory: string;
  dwelling: Dwelling;
  unitID?: string;
  propertyID?: string;
  imagesUrl?: string[];
  userID?: string;
  status?: string;
}

export interface MaddDataItem {
  EGID: string;
  street: string;
  houseNumber: string;
  yearOfConstruction: string | null;
  numberOfFloors: string;
  floorData: FloorData[];
  designation?: string;
}

export interface Building extends MaddDataItem {
  firstRental?: string | null;
  designation: string;
}

export interface BasicInfo {
  address: string;
  lat: number;
  long: number;
  wkid: number;
  egrid?: string;
  street: string;
  postalCode: string;
  location: string;
  country?: string;
  mendate?: string;
  administrator?: string;
}

export interface PropertyState {
  properties: getAllProperty[];
  selectedProperty: getProperty | null;
  isDataFound: boolean;
  loading: boolean;
  error: string | null;
}

export interface Property {
  propertyID?: string;
  basicInfo: BasicInfo;
  buildings: Building[];
}
export interface getAllProperty {
  propertyID: string;
  imagesUrl?: string[];
  address: string;
  lat: number;
  long: number;
  wkid: number;
  egrid: string;
  street: string;
  postalCode: string;
  location: string;
  country: string;
  mendate: string;
  administrator: string;
  EGID?: string;
  houseNumber?: string;
  designation?: string;
  yearOfConstruction: string | null;
  firstRental?: string;
  numberOfFloors?: string;
  status?: string;
  userID?: string;
}
export interface Uints extends MaddDataItem {
  firstRental?: string | null;
  designation: string;
}

export interface addAndUpdateProperty {
  propertyID?: string;
  imagesUrl?: string[];
  address: string;
  lat: number;
  long: number;
  wkid: number;
  egrid: string;
  street: string;
  postalCode: string;
  location: string;
  country: string;
  mendate: string;
  administrator: string;
  EGID?: string;
  houseNumber?: string;
  designation?: string;
  yearOfConstruction: string | null;
  firstRental?: string;
  numberOfFloors?: string;
  basicInfo?: BasicInfo;

  service?: {
    serviceContract?: string;
    maintenance?: string;
    serviceProvider?: string;
  };
  structural?: {
    buildYear?: string;
    noOfFloor?: string;
    buildingType?: string;
    yeatingSystem?: string;
    lastRenovationYear?: string;
  };
  condition?: {
    buildingCondition?: string;
    lastInspectionDate?: string;
    upcomingMaintencance?: string;
    reminder?: string;
    internalNotes?: string;
  };
  legalContract?: {
    contractStartDate?: string;
    contractEndDate?: string;
  };
  financial?: {
    purchasePrice?: string;
    currentValue?: string;
    rentalIncome?: string;
    operatingCosts?: string;
    netYield?: string;
  };
  units?: FloorData[];
  userID?: string;
  status?: string;
}
export interface getUnits {
  propertyID: string;
  status: string;
  EWID?: string;
  subcategory: string;
  dwelling: Dwelling;
  unitID?: string;
  userID: string;
}
export interface getProperty {
  property?: {
    propertyID: string;
    imagesUrl?: string[];
    address: string;
    lat: number;
    long: number;
    wkid: number;
    egrid: string;
    street: string;
    postalCode: string;
    location: string;
    country: string;
    mendate: string;
    administrator: string;
    EGID?: string;
    houseNumber?: string;
    designation?: string;
    yearOfConstruction: string | null;
    firstRental?: string;
    numberOfFloors?: string;
    userID?: string;
    service?: {
      serviceContract?: string;
      maintenance?: string;
      serviceProvider?: string;
    };
    structural?: {
      buildYear?: string;
      noOfFloor?: string;
      buildingType?: string;
      yeatingSystem?: string;
      lastRenovationYear?: string;
    };
    condition?: {
      buildingCondition?: string;
      lastInspectionDate?: string;
      upcomingMaintencance?: string;
      reminder?: string;
      internalNotes?: string;
    };
    legalContract?: {
      contractStartDate?: string;
      contractEndDate?: string;
    };
    financial?: {
      purchasePrice?: string;
      currentValue?: string;
      rentalIncome?: string;
      operatingCosts?: string;
      netYield?: string;
    };
  };
  units?: getUnits[];
}
export interface RecordModification {
  createDate: string;
  updateDate: string;
}

export interface Dwelling {
  administrativeDwellingNo?: string;
  yearOfConstruction?: string;
  noOfHabitableRooms: string;
  floor: string;
  multipleFloor: string;
  kitchen?: string;
  surfaceAreaOfDwelling: string;
  dwellingStatus?: string;
  designation: string;
  subcategory: string;
  recordModification?: RecordModification;
}

export interface RentalPropertyForm {
  id: string;
  EWID?: string;
  dwelling: Dwelling;
}

export interface BuildingFormValues {
  id: string;
  EGID: string;
  street: string;
  houseNumber: string;
  designation: string;
  yearOfConstruction?: string;
  numberOfFloors: number;
  properties: RentalPropertyForm[];
  firstRentalDate?: string | null;
}
