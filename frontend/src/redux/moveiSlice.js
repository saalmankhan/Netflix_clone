import { createSlice } from "@reduxjs/toolkit";

export const moveiSlice = createSlice({
    name: "movei",
    initialState: {
        nowPlayingMovei: null,
        popularMovei: null,
        topRatedMovei: null,
        upcomingMovei: null,
        trailerMovei: null,
        open: false,
        id: ""
    },
    reducers: {
        // actions
        getNowPlayingMovei: (state, action) =>{
            state.nowPlayingMovei = action.payload
        },
        getPopularMovei: (state, action) => {
            state.popularMovei = action.payload
        },
        getTopRatedMovei: (state, action) => {
            state.topRatedMovei = action.payload
        },
        getUpComingMovei: (state, action) => {
            state.upcomingMovei = action.payload
        },
        getTrailerOfMovei: (state, action) => {
            state.trailerMovei = action.payload
        },
        setOpen: (state, action) => {
            state.open = action.payload
        },
        setId: (state, action) => {
            state.id = action.payload
        }
    }
})

export const { getNowPlayingMovei, getPopularMovei, getUpComingMovei, getTopRatedMovei, getTrailerOfMovei, setOpen, setId} = moveiSlice.actions
export default moveiSlice.reducer