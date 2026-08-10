import { createSlice } from "@reduxjs/toolkit";

const produtoSlice = createSlice({
    name: "produtos",
    initialState: {
        allProdutos: [],
        singleProdutoById: null,
        searchText: "",     
        apply: false,  
        adminProdutos: [], 
        searchAdminProdutos: "", 
        filteredProdutos: [], 
        selectedCategory: "", 
        sortBy: "",
        favoritos: [],
    },
    reducers: {
        setAllProdutos: (state, action) => {
            state.allProdutos = action.payload;
            state.filteredProdutos = action.payload;
        },
        setSingleProdutoById: (state, action) => {
            state.singleProdutoById = action.payload;
        },
        setSearchText: (state, action) => {
            state.searchText = action.payload;
            state.filteredProdutos = state.allProdutos.filter(produto => 
                produto.nome_produto.toLowerCase().startsWith(action.payload.toLowerCase())
            );
        },
        setSelectedCategory: (state, action) => { 
            state.selectedCategory = action.payload;
            console.log("Filtro de categoria aplicado:", action.payload); 
            
            if (action.payload) {
                state.filteredProdutos = state.allProdutos.filter(produto =>
                    produto.categorias.includes(action.payload)
                );
                console.log("Produtos filtrados por categoria:", state.filteredProdutos); 
            } else {
                state.filteredProdutos = state.allProdutos; 
            }
        },
        setSortBy: (state, action) => { 
            state.sortBy = action.payload;
        },
        setApply: (state, action) => {
            state.apply = action.payload;
        },
        setAdminProdutos: (state, action) => {
            state.adminProdutos = action.payload;
        },
        setSearchAdminProdutos: (state, action) => {
            state.searchAdminProdutos = action.payload;
        },
        removeProduto: (state, action) => {
            if (state.adminProdutos) {
                state.adminProdutos = state.adminProdutos.filter(produto => produto._id !== action.payload);
            }
        },
        addFavorito: (state, action) => {
            if (!state.favoritos.some(fav => fav._id === action.payload._id)) { 
                state.favoritos.push(action.payload);
            }
        },
        removeFavorito: (state, action) => {
            state.favoritos = state.favoritos.filter(fav => fav._id !== action.payload); 
        },
        setFavoritos: (state, action) => {
            state.favoritos = action.payload;
          },
    }
}); 
export const {
    setAllProdutos, 
    setSingleProdutoById,
    setSearchText,
    setSelectedCategory, 
    setSortBy,
    setApply,
    setAdminProdutos,
    setSearchAdminProdutos,
    removeProduto,
    addFavorito, 
    removeFavorito,
    setFavoritos
} = produtoSlice.actions;
export default produtoSlice.reducer;