import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        usuario:null,
        loading:false,
    },
    reducers:{
        setLoading:(state, action) => {
            state.loading = action.payload;
        },
        setUsuario:(state,action) => {
            state.usuario = action.payload
        }
    }
});

export const {setLoading, setUsuario} = authSlice.actions;
export default authSlice.reducer;