/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getTokenLocalStorage } from "@/utils";

interface FileUploadState {
  loading: boolean;
  error: string | null;
  uploadResponse: any | null;
}

const initialState: FileUploadState = {
  loading: false,
  error: null,
  uploadResponse: null,
};

const API_BASE = `https://immo.thedevapp.online/api/auth/v1/user`;

export const uploadSingleFile = createAsyncThunk(
  "fileUpload/uploadSingleFile",
  async (formData: any, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/upload-single-file`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${getTokenLocalStorage("token")}`,
          },
        }
      );

      return response.data.response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to upload file"
      );
    }
  }
);

export const uploadMultipleFiles = createAsyncThunk(
  "fileUpload/uploadMultipleFiles",
  async (formData: any, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/upload-multiple-files`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${getTokenLocalStorage("token")}`,
          },
        }
      );

      return response.data.response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to upload files"
      );
    }
  }
);

export const deleteSingleFile = createAsyncThunk(
  "fileUpload/deleteSingleFile",
  async (fileUrl: string, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/delete-single-file`,
        { fileUrl },
        {
          headers: {
            Authorization: `Bearer ${getTokenLocalStorage("token")}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data.response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete file"
      );
    }
  }
);

export const deleteMultipleFiles = createAsyncThunk(
  "fileUpload/deleteMultipleFiles",
  async (fileUrls: string[], { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/delete-multiple-files`,
        {fileUrls} ,
        {
          headers: {
            Authorization: `Bearer ${getTokenLocalStorage("token")}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data.response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete files"
      );
    }
  }
);

const fileUploadSlice = createSlice({
  name: "fileUpload",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadSingleFile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadSingleFile.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResponse = action.payload;
        state.error = null;
      })
      .addCase(uploadSingleFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.uploadResponse = null;
      })
      .addCase(uploadMultipleFiles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadMultipleFiles.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResponse = action.payload;
        state.error = null;
      })
      .addCase(uploadMultipleFiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.uploadResponse = null;
      })
      .addCase(deleteSingleFile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSingleFile.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResponse = action.payload;
        state.error = null;
      })
      .addCase(deleteSingleFile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.uploadResponse = null;
      })
      .addCase(deleteMultipleFiles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteMultipleFiles.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResponse = action.payload;
        state.error = null;
      })
      .addCase(deleteMultipleFiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.uploadResponse = null;
      });
  },
});

export const fileUploadActions = fileUploadSlice.actions;
export default fileUploadSlice.reducer;