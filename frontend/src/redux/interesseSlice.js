import { createSlice } from "@reduxjs/toolkit";

const interesseSlice = createSlice({
    name: "interesse",
    initialState: {
        interessados:[], 
        allAppliedProdutos: [],
    },  
    reducers: {
        setAllAppliedProdutos: (state, action) => {
            state.allAppliedProdutos = action.payload;
        },
        setAllInteressados:(state,action) => {
            state.interessados = action.payload;
        },
        clearAllAppliedProdutos: (state) => {
            state.allAppliedProdutos = [];
        }
    }
});
export const { 
    setAllAppliedProdutos, 
    setAllInteressados,
    clearAllAppliedProdutos
 } = interesseSlice.actions;
export default interesseSlice.reducer;