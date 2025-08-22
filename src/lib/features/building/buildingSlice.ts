/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { MaddDataItem, Dwelling, Building } from "@/types/propertyTypes";

interface RentalPropertyForm {
  id: string;
  EWID?: string;
  dwelling: Dwelling;
}

interface BuildingFormValues extends Omit<Building, "floorData"> {
  id: string;
  properties: RentalPropertyForm[];
  numberOfFloors: string;
}

interface MaddResponse {
  data: MaddDataItem[];
}

interface MaddState {
  data: MaddDataItem[] | null;
  building: BuildingFormValues | null; // Now stores a single building
  loading: boolean;
  error: string | null;
  formState: {
    firstRentalDate: string | null; // Single date for the building
    subcategories: Record<string, string>; // Still track subcategories per unit
  };
}

const initialState: MaddState = {
  data: null,
  building: null, // Initialize as null instead of empty array
  loading: false,
  error: null,
  formState: {
    firstRentalDate: null, // Single date field
    subcategories: {},
  },
};

const API_BASE = `https://immo.thedevapp.online/api/auth/v1/user`;

export const fetchMaddData = createAsyncThunk<
  MaddDataItem[],
  number,
  { rejectValue: string }
>("madd/fetchMaddData", async (EGID: number, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.post<{ response: MaddResponse }>(
      `${API_BASE}/get-madd-unprotected`,
      { EGID },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.response.data;
  } catch (error: any) {
    return rejectWithValue(error.message || "An unknown error occurred");
  }
});

const maddSlice = createSlice({
  name: "madd",
  initialState,
  reducers: {
    initializeFormData: (state, action: PayloadAction<MaddDataItem>) => {
      const buildingData = action.payload;
      const buildingId = crypto.randomUUID();

      const initialProperties = buildingData.floorData.map((floor) => {
        const propertyId = crypto.randomUUID();
        return {
          id: propertyId,
          EWID: floor?.EWID,
          dwelling: {
            ...floor?.dwelling,
            subcategory: floor?.dwelling.subcategory || "Apartment",
            designation: floor?.dwelling.designation || "",
          },
        };
      });

      state.building = {
        id: buildingId,
        EGID: buildingData.EGID,
        street: buildingData.street,
        houseNumber: buildingData.houseNumber,
        designation:
          buildingData.designation ||
          `${buildingData.street} ${buildingData.houseNumber}`,
        yearOfConstruction: buildingData.yearOfConstruction,
        numberOfFloors: buildingData.numberOfFloors,
        properties: initialProperties,
      };

      state.formState.firstRentalDate = null;
      initialProperties.forEach((property) => {
        state.formState.subcategories[property.id] =
          property.dwelling.subcategory;
      });
    },

    updateBuilding: (
      state,
      action: PayloadAction<Partial<BuildingFormValues>>
    ) => {
      if (state.building) {
        state.building = { ...state.building, ...action.payload };
      }
    },

    addProperty: (state, action: PayloadAction<RentalPropertyForm>) => {
      if (state.building) {
        state.building.properties.push(action.payload);
        state.formState.subcategories[action.payload.id] =
          action.payload.dwelling.subcategory;
      }
    },

    // In your slice reducers:
    updateProperty: (state, action: PayloadAction<RentalPropertyForm>) => {
      if (state.building) {
        state.building.properties = state.building.properties.map((prop) =>
          prop.id === action.payload.id ? action.payload : prop
        );
        state.formState.subcategories[action.payload.id] =
          action.payload.dwelling.subcategory;
      }
    },

    deleteProperty: (state, action: PayloadAction<string>) => {
      // Just propertyId
      if (state.building) {
        state.building.properties = state.building.properties.filter(
          (prop) => prop.id !== action.payload
        );
        delete state.formState.subcategories[action.payload];
      }
    },

    updateFirstRentalDate: (state, action: PayloadAction<string | null>) => {
      state.formState.firstRentalDate = action.payload;
    },

    updateSubcategory: (
      state,
      action: PayloadAction<{ propertyId: string; subcategory: string }>
    ) => {
      const { propertyId, subcategory } = action.payload;
      state.formState.subcategories[propertyId] = subcategory;

      if (state.building) {
        state.building.properties = state.building.properties.map((property) =>
          property.id === propertyId
            ? {
                ...property,
                dwelling: { ...property.dwelling, subcategory },
              }
            : property
        );
      }
    },

    resetBuildingData: (state) => {
      state.building = null;
      state.formState = {
        firstRentalDate: null,
        subcategories: {},
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMaddData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMaddData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        // Auto-initialize with first building if available
        if (action.payload.length > 0) {
          const buildingData = action.payload[0];
          const buildingId = crypto.randomUUID();

          const initialProperties = buildingData.floorData.map((floor) => {
            const propertyId = crypto.randomUUID();
            return {
              id: propertyId,
              EWID: floor?.EWID,
              dwelling: {
                ...floor?.dwelling,
                subcategory: floor?.dwelling.subcategory || "Apartment",
                designation: floor?.dwelling.designation || "",
              },
            };
          });

          state.building = {
            id: buildingId,
            EGID: buildingData.EGID,
            street: buildingData.street,
            houseNumber: buildingData.houseNumber,
            designation:
              buildingData.designation ||
              `${buildingData.street} ${buildingData.houseNumber}`,
            yearOfConstruction: buildingData.yearOfConstruction,
            numberOfFloors: buildingData.numberOfFloors,
            properties: initialProperties,
          };

          state.formState.firstRentalDate = null;
          initialProperties.forEach((property) => {
            state.formState.subcategories[property.id] =
              property.dwelling.subcategory;
          });
        }
      })
      .addCase(fetchMaddData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch data";
      });
  },
});

export const {
  initializeFormData,
  updateBuilding,
  addProperty,
  updateProperty,
  deleteProperty,
  updateFirstRentalDate,
  updateSubcategory,
  resetBuildingData,
} = maddSlice.actions;

export default maddSlice.reducer;
