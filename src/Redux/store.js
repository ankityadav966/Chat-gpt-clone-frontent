import { configureStore } from "@reduxjs/toolkit";
import Rootreducer from "./RootReducer";

export const store = configureStore({
  reducer: Rootreducer,
});
