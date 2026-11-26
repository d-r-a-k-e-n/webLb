import { createSlice } from '@reduxjs/toolkit';

let toastId = 0;

const toastSlice = createSlice({
  name: 'toast',
  initialState: {
    toasts: [],
  },
  reducers: {
    addToast(state, action) {
      state.toasts.push(action.payload);
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter(
        (toast) => toast.id !== action.payload,
      );
    },
  },
});

export const { addToast, removeToast } = toastSlice.actions;

export function showToast({ message, type = 'success', duration = 4000 }) {
  return (dispatch) => {
    const id = ++toastId;

    dispatch(addToast({ id, message, type }));

    window.setTimeout(() => {
      dispatch(removeToast(id));
    }, duration);

    return id;
  };
}

export const selectToasts = (state) => state.toast.toasts;

export default toastSlice.reducer;
