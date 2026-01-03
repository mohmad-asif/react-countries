import { configureStore } from "@reduxjs/toolkit";
import countryReducer from "./countrySlice";

import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "countryUI",
  storage,
};

const persistedReducer = persistReducer(persistConfig, countryReducer);

export const store = configureStore({
  reducer: {
    countryUI: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
