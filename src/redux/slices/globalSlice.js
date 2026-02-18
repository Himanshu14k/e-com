import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isLoading: false,
    isSpinnerLoading: false,
    isTextLoading: false,
    loaderMessage: '',
};

const globalSlice = createSlice({
    name: 'global',
    initialState,
    reducers: {
        loadingOn: state => {
            state.isLoading = true;
        },
        loadingOff: state => {
            state.isLoading = false;
        },
        setSpinnerLoader: (state, action) => {
            state.isSpinnerLoading = action.payload;
        },
        setTextLoader: (state, action) => {
            state.isTextLoading = action.payload;
        },
        setLoaderMessage: (state, action) => {
            state.loaderMessage = action.payload;
        },
    },
});

export const {
    loadingOn,
    loadingOff,
    setSpinnerLoader,
    setTextLoader,
    setLoaderMessage,
} = globalSlice.actions;

export default globalSlice.reducer;
