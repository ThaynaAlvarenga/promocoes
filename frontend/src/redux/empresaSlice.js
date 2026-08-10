import { createSlice } from "@reduxjs/toolkit";

const empresaSlice = createSlice({
    name: "empresa",
    initialState: {
        empresas: [], 
        singleEmpresa: null, 
        selecteEmpresaIdForProdutoPost: null, 
        searchEmpresaByText: ""
    },
    reducers: { 
        setEmpresas: (state, action) => {
            state.empresas = action.payload;
        },
        setSingleEmpresa: (state, action) => {
            state.singleEmpresa = action.payload;
        },
        setSelectEmpresaIdForProdutoPost: (state, action) => {
            state.selecteEmpresaIdForProdutoPost = action.payload;
        },
        setSearchEmpresaByText: (state, action) => {
            state.searchEmpresaByText = action.payload;
        },
        removeEmpresa: (state, action) => {
            state.empresas = state.empresas.filter(empresa => empresa._id !== action.payload);
          },
    }
});

export const {
    setEmpresas,
    setSingleEmpresa,
    setSelectEmpresaIdForProdutoPost,
    setSearchEmpresaByText,
    removeEmpresa
} = empresaSlice.actions;

export default empresaSlice.reducer;
