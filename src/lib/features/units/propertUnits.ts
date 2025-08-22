/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/slices/unitSlice.ts

import { PropertyUnits } from "@/types/units";
import { getTokenLocalStorage } from "@/utils";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `https://immo.thedevapp.online/api/app/v1/property`;
const AUTH_TOKEN = getTokenLocalStorage("token");

// Thunk to add a unit
export const addUnit = createAsyncThunk(
  "units/addUnit",
  async (unitData: Omit<PropertyUnits, "unitID">, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/add-unit-in-property`,
        unitData,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );
      console.log("response", response);
      return response.data.response.data as PropertyUnits;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Thunk to get unit detail
export const getUnitDetail = createAsyncThunk(
  "units/getUnitDetail",
  async (unitID: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/get-unit-detail?unitID=${unitID}`,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );
      console.log("response", response);
      return response.data.response.data as PropertyUnits;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Thunk to update a unit
export const updateUnit = createAsyncThunk(
  "units/updateUnit",
  async (unitData: PropertyUnits, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/update-unit`, unitData, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      console.log("update response", response);
      return response.data.response.data as PropertyUnits;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

interface UnitState {
  unit: PropertyUnits | null;
  loading: boolean;
  error: string | null;
}

const initialState: UnitState = {
  unit: null,
  loading: false,
  error: null,
};

const unitSlice = createSlice({
  name: "units",
  initialState,
  reducers: {
    resetUnitState: (state) => {
      state.unit = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addUnit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        addUnit.fulfilled,
        (state, action: PayloadAction<PropertyUnits>) => {
          state.unit = action.payload;
          state.loading = false;
        }
      )
      .addCase(addUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(getUnitDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getUnitDetail.fulfilled,
        (state, action: PayloadAction<PropertyUnits>) => {
          state.unit = action.payload;
          state.loading = false;
        }
      )
      .addCase(getUnitDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ✅ updateUnit extra reducers
      .addCase(updateUnit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        updateUnit.fulfilled,
        (state, action: PayloadAction<PropertyUnits>) => {
          state.unit = action.payload;
          state.loading = false;
        }
      )
      .addCase(updateUnit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetUnitState } = unitSlice.actions;
export default unitSlice.reducer;
