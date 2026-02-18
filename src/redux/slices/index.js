import { combineReducers } from '@reduxjs/toolkit';
import globalReducer from './globalSlice';
import productsReducer from '../reducers/productsReducer';
import { emptySplitApi } from '../services';

export const rootReducer = combineReducers({
    global: globalReducer,
    productsReducer: productsReducer,
    [emptySplitApi.reducerPath]: emptySplitApi.reducer,
});

export default rootReducer;
