import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

// types/masterAgentBot.ts
export interface Message {
    text: string;
    sender: "sender" | "bot";
    timestamp: string;
  }
  
  export interface MasterAgentBotState {
    messages: Message[];
    loading: boolean;
    error: string | null;
  }  

const API_URL = "https://bilal3.thedevapp.online/ask";

interface SendMessagePayload {
  question: string;
 user_id: string;
}

export const sendMessageToBot = createAsyncThunk<
  string, // return type
  SendMessagePayload,
  { rejectValue: string }
>("masterAgentBot/sendMessage", async ({ question, user_id }, { rejectWithValue }) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, user_id }),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();
    return data.answer || "Sorry, no answer found.";
  } catch (err) {
    console.error("Bot API Error:", err);
    return rejectWithValue("Error contacting server.");
  }
});

const initialState: MasterAgentBotState = {
  messages: [],
  loading: false,
  error: null,
};

const masterAgentBotSlice = createSlice({
  name: "masterAgentBot",
  initialState,
  reducers: {
    appendUserMessage: (state, action: PayloadAction<string>) => {
      state.messages.push({ 
        text: action.payload, 
        sender: "sender",
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        })
      });
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessageToBot.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessageToBot.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.messages.push({ 
          text: action.payload, 
          sender: "bot",
          timestamp: new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
          })
        });
      })
      .addCase(sendMessageToBot.rejected, (state, action) => {
        state.loading = false;
        const errorMsg = action.payload ?? "Unknown error";
        state.error = errorMsg;
        state.messages.push({ 
          text: errorMsg, 
          sender: "bot",
          timestamp: new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
          })
        });
      });
  },
});

export const { appendUserMessage, clearMessages } = masterAgentBotSlice.actions;
export default masterAgentBotSlice.reducer;
