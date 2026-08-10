import React, { useEffect, useState } from 'react';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import axios from 'axios';
import { toast } from 'sonner';
import Navbar from './shared/Navbar';
import { useDispatch } from 'react-redux';
import { setSingleEmpresa } from '@/redux/empresaSlice';
import { useNavigate } from 'react-router-dom';

const EmpresaCreate = () => { 
    const [nomeEmpresa, setNomeEmpresa] = useState("");
    const [disable, setDisable] = useState(true);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const createNewEmpresa = async () => {
        try {
            const res = await axios.post("http://localhost:8000/api/v1/empresa/register", { nomeEmpresa }, {
                headers: {
                    'Content-Type': 'application/json' 
                },
                withCredentials: true 
            });
            if (res?.data?.success) {
                dispatch(setSingleEmpresa(res.data.empresa));
                toast.success(res.data.message);
                navigate(`/admin/empresas/${res?.data?.empresa?._id}`);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message);
        }
    };

    useEffect(() => {
        setDisable(nomeEmpresa.trim() === "");
    }, [nomeEmpresa]);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className='max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10'>
                <h1 className='font-semibold text-3xl text-gray-800 mb-4'>Nome da sua Empresa</h1>
                <p className='text-gray-600 mb-6'>Qual é o nome da sua loja ou negócio? Você pode mudar isso mais tarde.</p>
                
                <div className='mb-6'>
                    <Label>Nome</Label>
                    <Input 
                        value={nomeEmpresa} 
                        onChange={(e) => setNomeEmpresa(e.target.value)} 
                        className='my-2' 
                        placeholder="Nome da sua loja ou negócio."
                    />
                </div>
                
                <div className='flex justify-between items-center'>
                    <Button variant="outline" onClick={() => navigate("/admin/empresas")}>Cancelar</Button>
                    <Button 
                        className='bg-[#0D5C63] hover:bg-[#44A1A0] transition-colors duration-300' 
                        disabled={disable} 
                        onClick={createNewEmpresa}
                    >
                        Continuar
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default EmpresaCreate;
