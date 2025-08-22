/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import {
  addAndUpdateProperty,
  getAllProperty,
  getProperty,
  PropertyState,
} from "@/types/propertyTypes";

const initialState: PropertyState = {
  properties: [],
  selectedProperty: null,
  isDataFound: false,
  loading: false,
  error: null,
};

const API_URL = `https://immo.thedevapp.online/api/app/v1/property`;

export const createProperty = createAsyncThunk(
  "properties/create",
  async (property: addAndUpdateProperty, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${API_URL}/add-property`, property, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

export const getAllProperties = createAsyncThunk(
  "properties/getAll",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/get-all-properties`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data.response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

export const updateProperty = createAsyncThunk(
  "properties/update",
  async (
    { id, data }: { id: string | null; data: addAndUpdateProperty },
    thunkAPI
  ) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${API_URL}/update-property`,
        {
          propertyID: id,
          ...data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

export const getPropertyById = createAsyncThunk(
  "properties/getById",
  async (id: string | null, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/get-property`, {
        params: { propertyID: id },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  }
);

// export const deleteProperty = createAsyncThunk(
//   "properties/delete",
//   async (id: string, thunkAPI) => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.delete(`${API_URL}/delete-property`, {
//         params: { propertyID: id },
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       return id;
//     } catch (err: any) {
//       return thunkAPI.rejectWithValue(err.response.data);
//     }
//   }
// );

const propertySlice = createSlice({
  name: "property",
  initialState,
  reducers: {
    resetIsFoundData: (state) => {
      state.isDataFound = false;
      state.selectedProperty = null;
    },
    resetPropertyState: (state) => {
      state.selectedProperty = null;
      state.isDataFound = false;
      state.loading = false;
      state.error = null;
    },
    clearSelectedProperty: (state) => {
      state.selectedProperty = null;
      state.isDataFound = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProperty.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        createProperty.fulfilled,
        (state, action: PayloadAction<getAllProperty>) => {
          state.loading = false;
          state.properties.push(action.payload);
        }
      )
      .addCase(createProperty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(getAllProperties.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        getAllProperties.fulfilled,
        (state, action: PayloadAction<getAllProperty[]>) => {
          state.loading = false;
          state.properties = action.payload;
        }
      )
      .addCase(getAllProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProperty.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        updateProperty.fulfilled,
        (state, action: PayloadAction<getAllProperty>) => {
          state.loading = false;
          state.properties = state.properties.map((p) =>
            p.propertyID === action.payload.propertyID ? action.payload : p
          );
        }
      )
      .addCase(updateProperty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(getPropertyById.pending, (state) => {
        state.loading = true;
        state.isDataFound = false;
      })
      .addCase(
        getPropertyById.fulfilled,
        (state, action: PayloadAction<getProperty>) => {
          state.loading = false;
          state.isDataFound = true;
          state.selectedProperty = action.payload;
        }
      )
      .addCase(getPropertyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
    // .addCase(deleteProperty.pending, (state) => {
    //   state.loading = true;
    // })
    // .addCase(deleteProperty.fulfilled, (state, action: PayloadAction<string>) => {
    //   state.loading = false;
    //   state.properties = state.properties.filter(
    //     (p) => p.propertyID !== action.payload
    //   );
    // })
    // .addCase(deleteProperty.rejected, (state, action) => {
    //   state.loading = false;
    //   state.error = action.payload as string;
    // });
  },
});

export const { resetIsFoundData, resetPropertyState, clearSelectedProperty } =
  propertySlice.actions;
export default propertySlice.reducer;
