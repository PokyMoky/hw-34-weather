import {applyMiddleware, createStore} from "redux";
import {weatherReducer} from "./weatherReducer.ts";
import {thunk} from "redux-thunk";

export const store = createStore(weatherReducer, applyMiddleware(thunk));

export type AppDispatch = typeof store.dispatch;
export type  RootState = ReturnType<typeof store.getState>;
export type StoreType = typeof store;