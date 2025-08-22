/* eslint-disable @typescript-eslint/no-explicit-any */
// features/tenant/tenantSlice.ts

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import {
  TenantById,
  TenantPayload,
  TenantResponse,
} from "@/types/tenant.types";
import { getTokenLocalStorage } from "@/utils";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE}/api/app/v1/tenant`;
// const BASE_URL = "localhost:4242/api";
const AUTH_TOKEN = getTokenLocalStorage("token");
// //console.log("AUTH_TOKEN", AUTH_TOKEN);
// const AUTH_TOKEN = localStorage.getItem('token');
// //console.log("AUTH_TOKEN", AUTH_TOKEN);
// Async Thunks
export const addTenant = createAsyncThunk<TenantResponse, TenantPayload>(
  "tenant/addTenant",
  async (payload, thunkAPI) => {
    try {
      const response = await axios.post(`${BASE_URL}/add-tenant`, payload, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to add tenant"
      );
    }
  }
);

export const updateTenant = createAsyncThunk<TenantResponse, TenantPayload>(
  "tenant/updateTenant",
  async (payload, thunkAPI) => {
    try {
      const response = await axios.put(`${BASE_URL}/update-tenant`, payload, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to update tenant"
      );
    }
  }
);

export const getTenantById = createAsyncThunk<TenantById, string>(
  "tenant/getTenantById",
  async (tenantID, thunkAPI) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/get-tenant?tenantID=${tenantID}`,
        {
          headers: {
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
        }
      );
      // //console.log("response", response);
      return response.data.response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to fetch tenant"
      );
    }
  }
);

export const getAllTenants = createAsyncThunk<TenantPayload[], void>(
  "tenant/getAllTenants",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(`${BASE_URL}/get-all-tenant`, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      // //console.log("response", response.data.response.data);
      return response.data.response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to fetch tenants"
      );
    }
  }
);

export const deleteTenantById = createAsyncThunk<string, string>(
  "tenant/deleteTenantById",
  async (tenantID, thunkAPI) => {
    try {
      await axios.delete(`${BASE_URL}/delete-tenant?tenantID=${tenantID}`, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      return tenantID;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to delete tenant"
      );
    }
  }
);

// Slice
interface TenantState {
  tenants: TenantPayload[];
  currentTenant: TenantById | null;
  loading: boolean;
  error: string | null;
}

const initialState: TenantState = {
  tenants: [],
  currentTenant: null,
  loading: false,
  error: null,
};

const tenantSlice = createSlice({
  name: "tenant",
  initialState,
  reducers: {
    clearCurrentTenant: (state) => {
      state.currentTenant = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTenant.fulfilled, (state, action) => {
        state.loading = false;
        const newTenant = action.payload?.data;
        if (newTenant) {
          state.tenants.push(newTenant);
        } else {
          console.warn("Received undefined tenant in payload:", action.payload);
        }
      })
      .addCase(addTenant.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTenant.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.data;
        if (!updated || !updated.tenantID) {
          console.error("Updated tenant missing tenantID!", updated);
          return;
        }
        state.tenants = state.tenants.map((t) =>
          t.tenantID === updated.tenantID ? updated : t
        );
      })
      .addCase(updateTenant.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getTenantById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTenantById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTenant = action.payload;
      })
      .addCase(getTenantById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getAllTenants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTenants.fulfilled, (state, action) => {
        state.loading = false;
        state.tenants = action.payload;
      })
      .addCase(getAllTenants.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteTenantById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTenantById.fulfilled, (state, action) => {
        state.loading = false;
        state.tenants = state.tenants.filter(
          (t) => t.nationalId !== action.payload
        );
      })
      .addCase(deleteTenantById.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentTenant } = tenantSlice.actions;
export default tenantSlice.reducer;
