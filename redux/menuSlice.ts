import {
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

interface MenuState {
  activeMenu: number | null;
}

const initialState: MenuState = {
  activeMenu: null,
};

const menuSlice = createSlice({
  name: "menu",

  initialState,

  reducers: {
    toggleMenu: (
      state,
      action: PayloadAction<number>
    ) => {
      if (state.activeMenu === action.payload) {
        state.activeMenu = null;
      } else {
        state.activeMenu = action.payload;
      }
    },

    closeMenu: (state) => {
      state.activeMenu = null;
    },
  },
});

export const {
  toggleMenu,
  closeMenu,
} = menuSlice.actions;

export default menuSlice.reducer;