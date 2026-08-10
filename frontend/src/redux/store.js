import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authSlice from "./authSlice";
import produtoSlice from "./produtoSlice";
import empresaSlice from "./empresaSlice";
import interesseSlice from "./interesseSlice";

// Configuração para persistência
const persistConfig = {
    key: 'root',
    version: 1,
    storage, 
};

// Combina os reducers
const rootReducer = combineReducers({
    auth: authSlice,
    produto: produtoSlice,
    empresa: empresaSlice,
    interesse: interesseSlice,
});

// Cria o reducer persistente
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configura a store
const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export default store;
