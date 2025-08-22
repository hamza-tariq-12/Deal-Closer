// types/tenant.types.ts

import { addAndUpdateProperty, FloorData } from "./propertyTypes";

export interface TenantPayload {
  imageUrl: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  nationalId: string;
  emergencyContact: string;
  nationality: string;
  socialSecurityNo: string;
  identificationFileUrl: string | null;
  registeredAddress: string;
  language: string;
  preferredChannel: string;
  escalationLogic: string;
  fileUrl: string | null;
  filesUrls: string[];
  propertyID: string;
  unitID: string;
  leaseType: string;
  contractType: string;
  interest: string;
  serviceChargesType: string;
  contractPaymentMethod: string;
  startDate: string;
  endDate: string;
  duration: string;
  noticePeriod: string;
  monthlySalary: number;
  monthlyRent: number;
  utilityPayment: number;
  depositAmount: number;
  depositPaid: string;
  bankName: string;
  iban: string;
  paymentMethod: string;

  copartner: {
    fullname?: string;
    email?: string;
    dob?: string;
    relation?: string;
    legally?: string;
    liability?: boolean;
    Termination?: string;
    municipality?: string;
    communication?: string;
  };

  tenantID?: string; // only required for update
}

export interface TenantResponse {
  message: string;
  data: TenantPayload;
}

export interface Tenant {
  tenantID: string;
  imageUrl: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  nationalId: string;
  emergencyContact: string;
  filesUrls: string[];
  propertyID:string;
  unitID: string;
  leaseType: string;
  startDate: string;
  endDate: string;
  duration: string;
  noticePeriod: string;
  monthlyRent: number;
  utilityPayment: number;
  depositAmount: number;
  depositPaid: string;
  bankName: string;
  iban: string;
  paymentMethod: string;
  contractStatus?: string,
  userID?:string
}

export interface TenantById extends TenantPayload {
  property: addAndUpdateProperty;
  unit: FloorData;
}

