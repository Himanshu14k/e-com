import {
    loadingOff,
    loadingOn,
    setSpinnerLoader,
    setTextLoader,
    setLoaderMessage,
} from '../redux/slices/globalSlice';

let dispatch = null;

export const setDispatch = (data) => {
    dispatch = data;
};

export const setLoaderOn = () => {
    if (dispatch) {
        dispatch(loadingOn());
    }
};

export const setLoaderOff = () => {
    if (dispatch) {
        dispatch(loadingOff());
    }
};

export const setSpinnerLoaderOn = () => {
    if (dispatch) {
        dispatch(setSpinnerLoader(true));
    }
};

export const setSpinnerLoaderOff = () => {
    if (dispatch) {
        dispatch(setSpinnerLoader(false));
    }
};

export const setTextLoaderOn = (message) => {
    if (dispatch) {
        dispatch(setLoaderMessage(message));
        dispatch(setTextLoader(true));
    }
};

export const setTextLoaderOff = () => {
    if (dispatch) {
        dispatch(setTextLoader(false));
        dispatch(setLoaderMessage(undefined));
    }
};
