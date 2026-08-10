import { setSingleEmpresa } from "@/redux/empresaSlice";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetEmpresaById = (id) => {
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchEmpresaDetails = async () => {  
            try {
                axios.defaults.withCredentials = true;
                const res = await axios.get(`http://localhost:8000/api/v1/empresa/get/${id}`);
                    dispatch(setSingleEmpresa(res.data.empresa));
                    console.log("Resposta da API:", res.data);

            } catch (error) {
                console.log("Ocorreu um erro ao buscar detalhes da empresa",error);
            }
        };
        fetchEmpresaDetails(); 
    },[id,dispatch])
};
export default useGetEmpresaById;