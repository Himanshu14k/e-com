import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import { rootReducer } from '../slices';
import { emptySplitApi } from '../services';
import { persistConfig } from './persistConfig';
import { setDispatch } from '../../helper/commonFunction';

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(emptySplitApi.middleware),
});

// Set dispatch for commonFunction helpers
setDispatch(store.dispatch);

export const persistor = persistStore(store);

export default store;
