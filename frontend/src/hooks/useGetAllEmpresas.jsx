import { setEmpresas } from "@/redux/empresaSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllEmpresas = () => {
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchEmpresas = async () => {  
            try { 
                axios.defaults.withCredentials = true;
                const res = await axios.get(`http://localhost:8000/api/v1/empresa/get`);
                dispatch(setEmpresas(res.data.empresas));
            
            } catch (error) {
                console.log("Ocorreu um erro ao buscar detalhes da empresa",error);
            }
        };
        fetchEmpresas();
    },[])
};
export default useGetAllEmpresas;