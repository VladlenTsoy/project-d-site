import {configureStore} from "@reduxjs/toolkit"
import stylesReducer from "./features/styles/stylesSlice"
import {stylesApi} from "./features/styles/stylesApi"

export const store = configureStore({
    reducer: {
        styles: stylesReducer,
        [stylesApi.reducerPath]: stylesApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(stylesApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
