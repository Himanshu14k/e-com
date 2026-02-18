import AsyncStorage from '@react-native-async-storage/async-storage';
import { createMigrate } from 'redux-persist';

const migrations = {
  0: (state) => {
    return {};
  },
  1: (state) => {
    const { oldKey, ...rest } = state;
    return rest;
  },
};

export const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  version: 1,
  migrate: createMigrate(migrations, { debug: false }),
};
