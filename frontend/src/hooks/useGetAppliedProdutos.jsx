import { setAllAppliedProdutos } from '@/redux/interesseSlice';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useGetAppliedProdutos = () => {
    const dispatch = useDispatch();
    const { usuario } = useSelector((store) => store.auth); 
    useEffect(() => {
        const fetchAppliedProdutos = async () => {
            if (!usuario?._id) return; 

            try {
                axios.defaults.withCredentials = true;
                const res = await axios.get('http://localhost:8000/api/v1/interesse/get', {
                    params: { userId: usuario._id } // Envia o ID do usuário como parâmetro
                });
                if (res.data.success) {
                    dispatch(setAllAppliedProdutos(res.data.interesse));
                }
            } catch (error) {
                console.error('Erro ao buscar produtos aplicados:', error);
            }
        };

        fetchAppliedProdutos();
    }, [dispatch, usuario]); 
};

export default useGetAppliedProdutos;
