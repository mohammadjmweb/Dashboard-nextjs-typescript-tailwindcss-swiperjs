import { configureStore } from "@reduxjs/toolkit";

import sidebarReducer from "./sidebarSlice";
import menuReducer from "./menuSlice";

export const store = configureStore({
  reducer: {
    sidebar: sidebarReducer,
    menu: menuReducer,
  },
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;