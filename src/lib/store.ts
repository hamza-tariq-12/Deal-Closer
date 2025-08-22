import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/lib/features/auth/authSlice";
import addressReducer from "@/lib/features/address/addressSlice";
import basicInfoReducer from "@/lib/features/basicInfo/basicInfoSlice";
import maddReducer from "@/lib/features/building/buildingSlice";
import propertyDataReducer from "@/lib/features/propertyData/propertyDataSlice";
import tenantReducer from "@/lib/features/tenant/tenantSlice";
import unitReducer from "@/lib/features/units/propertUnits";
import masterAgentBotReducer from "@/lib/features/masterAgentBot/masterAgentBotSlice";
/**
 * we pass three in store
 *1.reduceer function //compulsory this must return object/state
 *2.Object //react-presist (oprional)
 *3.function //for enhacemant (optionnal)
 **/
export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      address: addressReducer,
      basicInfo: basicInfoReducer,
      building: maddReducer,
      propertyData: propertyDataReducer,
      tenant: tenantReducer,
      unit:unitReducer,
      masterAgentBot: masterAgentBotReducer,
    },
    // middleware: (getDefaultMiddleware) =>
    //   getDefaultMiddleware({
    //     serializableCheck: false,
    //   }),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
