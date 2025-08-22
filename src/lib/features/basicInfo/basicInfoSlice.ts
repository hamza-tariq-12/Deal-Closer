/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Define the PropertyState interface with default values

export interface PropertyData {
  address: string;
  street: string;
  postalCode: string;
  location: string;
  egrid?: string;
  country?: string;
  mendate?: string;
  administrator: string;
  lat: number;
  long: number;
  wkid: number;
  FoundData?: boolean;
}
// export interface basicPropertyleft {
//   street: string;
//   postalcode: string;
//   location: string;
//   egrid: string;
//   country: string;
//   mandate: string;
//   administrator: string;
// }
interface PropertyState {
  property: PropertyData;
  loading: boolean;
  error: string | null;
}

// Default property values

const defaultProperty: PropertyData = {
  address: "",
  street: "",
  postalCode: "",
  location: "",
  egrid: "",
  country: "",
  mendate: "",
  administrator: "",
  lat: 0,
  long: 0,
  wkid: 0,
  FoundData: false,
};

// Initial state for the property slice
const initialState: PropertyState = {
  property: defaultProperty,
  loading: false,
  error: null,
};
// const API_URL = "https://immo.thedevapp.online/api/app/v1/property";
// export const getBasicInfo = createAsyncThunk(
//   "properties/create",
//   async (featureId: string, thunkAPI) => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.post(`${API_URL}/getbasicInfo`, featureId, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       return res.data;
//     } catch (err: any) {
//       return thunkAPI.rejectWithValue(err.response.data);
//     }
//   }
// );
// Async thunk to fetch and extract specific fields from an API
export const fetchProperty = createAsyncThunk(
  "property/fetchProperty",
  async (featureId: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bfs.gebaeude_wohnungs_register/${featureId}?returnGeometry=true`
      );

      const feature = response.data.feature;

      if (!feature) {
        return rejectWithValue("No feature data found");
      }

      const extractedProperty: PropertyData = {
        address: "",
        street: feature.attributes.strname_deinr || "",
        postalCode: feature.attributes.plz_plz6 || "",
        location: feature.attributes.ggdename || "",
        egrid: feature.attributes.egrid || "",
        country: feature.attributes.country || "",
        mendate: feature.attributes.mandate || "",
        administrator: feature.attributes.administrator || "",
        lat: feature.geometry.y | 0,
        long: feature.geometry.x | 0,
        wkid: feature.geometry.spatialReference.wkid || 0,
        FoundData: true,
      };

      return extractedProperty;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch property data"
      );
    }
  }
);

const propertySlice = createSlice({
  name: "property",
  initialState,
  reducers: {
    resetProperty: (state) => {
      state.property = defaultProperty;
      state.loading = false;
      state.error = null;
    },
    setUpdatedPropertyData: (
      state,
      action: PayloadAction<Partial<PropertyData>>
    ) => {
      state.property = {
        ...state.property,
        ...action.payload,
      };
    },
    resetFoundData: (state) => {
      state.property.FoundData = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProperty.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProperty.fulfilled,
        (state, action: PayloadAction<PropertyData>) => {
          state.loading = false;
          state.property = action.payload;
        }
      )
      .addCase(fetchProperty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        // Keep the existing property data or reset to default?
        // state.property = defaultProperty; // Uncomment if you want to reset on error
      });
  },
});

export const { resetProperty, setUpdatedPropertyData, resetFoundData } =
  propertySlice.actions;
export default propertySlice.reducer;
