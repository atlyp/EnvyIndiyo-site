import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

export const centerSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    addMore: (state) => {
      state.count = state.count + 1;
    },
  },
});
export const { addMore } = centerSlice.actions;
export default centerSlice.reducer;
