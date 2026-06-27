import { createSlice } from "@reduxjs/toolkit"

const searchSlice = createSlice({
    name: "search",
    initialState: {
        moveiName: null,
        searchedMoveis: null
    },
    reducers: {
        // actions
        setSearchedMoveiDetials: (state, action) => {
            const { searchMovei, moveis} = action.payload
            state.moveiName = searchMovei
            state.searchedMoveis = moveis
        }
    }
})

export const { setSearchedMoveiDetials } = searchSlice.actions
export default searchSlice.reducer