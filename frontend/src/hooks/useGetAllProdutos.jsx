import { setAllProdutos } from "@/redux/produtoSlice";
import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"

const useGetAllProdutos = () => { 
    const dispatch = useDispatch();
    const { searchText } = useSelector(store => store.produto);
 
    useEffect(() => {
        const fetchProdutos = async () => { 
            try { 
                axios.defaults.withCredentials = true;
                const res = await axios.get(`http://localhost:8000/api/v1/produto/get`);
                
                if (res.data.success) {
                    dispatch(setAllProdutos(res.data.produtos));
                    console.log("Produtos recebidos:", res.data.produtos);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchProdutos();
    }, [searchText, dispatch])
}
export default useGetAllProdutos;