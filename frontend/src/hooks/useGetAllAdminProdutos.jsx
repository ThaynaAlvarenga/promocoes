import { setAdminProdutos } from "@/redux/produtoSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllAdminProdutos = () => { 
    const dispatch = useDispatch(); 
    useEffect(() => {
        const fetchAdminProdutos = async () => {
            try { 
                axios.defaults.withCredentials = true;
                const res = await axios.get('http://localhost:8000/api/v1/produto/getadminprodutos');
                if(res.data.success){ 
                    dispatch(setAdminProdutos(res.data.produtos));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchAdminProdutos();
    }, []);
}
export default useGetAllAdminProdutos;