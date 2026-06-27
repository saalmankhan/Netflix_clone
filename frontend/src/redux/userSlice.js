import { createSlice } from "@reduxjs/toolkit"

export const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        isloading: false,
        toggle: false
    },
    reducers: {
        //action
        setUser: (state, action)=>{
            state.user = action.payload
        },
        setLoading: (state, action)=>{
            state.isloading = action.payload
        },
        setToggle: (state) => {
            state.toggle = !state.toggle
        }
    }
})
export const { setUser, setLoading, setToggle } = userSlice.actions
export default userSlice.reducer