/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Types
interface Address {
  label: string;
  featureId: string;
  egid?: string;
  strname_deinr?: string;
  plz_plz6?: string;
  ggdename?: string;
  egrid?: string;
}

interface AddressState {
  addresses: Address[];
  loading: boolean;
  error: string | null;
}

// Utility function to clean the label
const cleanLabel = (label: string): string => {
  return label.replace(/<\/?b>/g, "");
};

// Initial state
const initialState: AddressState = {
  addresses: [],
  loading: false,
  error: null,
};

// Async thunk
export const fetchAddresses = createAsyncThunk<
  Address[],
  string,
  { rejectValue: string }
>("address/fetchAddresses", async (searchText, { rejectWithValue }) => {
  try {
    let response;

    // Check for 5-digit EGID
    if (/^\d{5}$/.test(searchText)) {
      response = await axios.get(
        "https://api3.geo.admin.ch/rest/services/api/MapServer/find",
        {
          params: {
            layer: "ch.bfs.gebaeude_wohnungs_register",
            returnGeometry: false,
            searchField: "egid",
            searchText,
            contains: false,
          },
        }
      );
      //   //console.log("response", response);

      const results: Address[] = response.data.results.map((result: any) => ({
        featureId: result.featureId,
        egid: result.attributes.egid,
        strname_deinr: result.attributes.strname_deinr,
        plz_plz6: result.attributes.plz_plz6,
        ggdename: result.attributes.ggdename,
        egrid: result.attributes.egrid,
        label: `${result.attributes.strname_deinr} ${result.attributes.plz_plz6} ${result.attributes.ggdename}`,
      }));
      //   //console.log("results", results);

      return results;
    }

    // Check for EGRID (starts with "ch" and at least one digit)
    if (/^ch\d+/i.test(searchText)) {
      response = await axios.get(
        "https://api3.geo.admin.ch/rest/services/api/MapServer/find",
        {
          params: {
            layer: "ch.bfs.gebaeude_wohnungs_register",
            returnGeometry: false,
            searchField: "egrid",
            searchText,
            contains: false,
          },
        }
      );
      //console.log("response", response);

      const results: Address[] = response.data.results.map((result: any) => ({
        featureId: result.featureId,
        egid: result.attrs.egid,
        strname_deinr: result.attrs.strname_deinr,
        plz_plz6: result.attrs.plz_plz6,
        ggdename: result.attrs.ggdename,
        egrid: result.attrs.egrid,
        label: `${result.attributes.strname_deinr} ${result.attributes.plz_plz6} ${result.attributes.ggdename}`,
      }));
      //console.log("results", results);

      return results;
    }

    // Default Search for label and featureId
    response = await axios.get(
      "https://api3.geo.admin.ch/rest/services/api/SearchServer",
      {
        params: {
          searchText,
          type: "locations",
          limit: 50,
          features: "ch.bfs.gebaeude_wohnungs_register",
          origins: "address",
          returnGeometry: false,
        },
      }
    );

    const results: Address[] = response.data.results.map((result: any) => ({
      label: cleanLabel(result.attrs.label),
      featureId: result.attrs.featureId,
    }));

    return results;
  } catch (error: any) {
    return rejectWithValue(error.response?.data || error.message);
  }
});

// Slice
const addressSlice = createSlice({
  name: "address",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddresses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchAddresses.fulfilled,
        (state, action: PayloadAction<Address[]>) => {
          state.loading = false;
          state.addresses = action.payload;
        }
      )
      .addCase(fetchAddresses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch addresses";
      });
  },
});

export default addressSlice.reducer;
