import { configureStore } from "@reduxjs/toolkit";

import centerSliceReducer from "./centerSlice";
export const store = configureStore({
  reducer: { center: centerSliceReducer },
});
