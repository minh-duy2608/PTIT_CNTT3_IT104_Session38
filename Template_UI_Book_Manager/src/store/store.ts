import { configureStore } from "@reduxjs/toolkit";
import bookSlice from "../components/bookSlice";

export const store = configureStore({
  reducer: {
    books: bookSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispath = typeof store.dispatch;
