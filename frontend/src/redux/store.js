import {configureStore} from "@reduxjs/toolkit"
import userReducer from "../redux/userSlice"
import moveiReducer from "../redux/moveiSlice"
import searchReducer from "../redux/searchSlice"

export const store = configureStore({
    reducer: {
        users: userReducer,
        moveis: moveiReducer,
        search: searchReducer
    }
})