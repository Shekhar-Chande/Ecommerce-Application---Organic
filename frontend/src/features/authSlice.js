import { createSlice } from "@reduxjs/toolkit";

const loadState = () => {
  try {
    const seralizedState = sessionStorage.getItem("userAuth");
    if (seralizedState === null) {
      return {
        userFirstName: null,
        userEmail: null,
        userRole: null,
      };
    }
    return JSON.parse(seralizedState);
  } catch (err) {
    return {
      userFirstName: null,
      userEmail: null,
      userRole: null,
    };
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: loadState(),

  reducers: {
    authDetails: (state, action) => {
      const { userFirstName, userEmail, userRole } = action.payload;
      (state.userFirstName = userFirstName),
        (state.userEmail = userEmail),
        (state.userRole = userRole);

      sessionStorage.setItem("userAuth", JSON.stringify(state));
    },
  },
});

export const authActions = authSlice.actions;
export default authSlice;
