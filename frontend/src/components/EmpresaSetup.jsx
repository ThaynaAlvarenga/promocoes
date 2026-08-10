import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { useSelector } from 'react-redux';
import { Button } from './ui/button';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom'; 
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import useGetEmpresaById from '@/hooks/useGetEmpresaById';

const EmpresaSetup = () => {
    const params = useParams();
    useGetEmpresaById(params.id); 
    const { singleEmpresa } = useSelector(store => store.empresa);
    const [input, setInput] = useState({
        nome: '',
        descricao: '',
        telefone: '',
        instagram: '',
        endereco: '',
        file: null
    });

    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    };

    const submitHandler = async (e) => {
        e.preventDefault();       
        const formData = new FormData();
        formData.append('nome', input.nome);
        formData.append('descricao', input.descricao);
        formData.append('telefone', input.telefone);
        formData.append('instagram', input.instagram);
        formData.append('endereco', input.endereco);
        if (input.file) {
            formData.append('file', input.file);
        }
        try {
            const res = await axios.put(`http://localhost:8000/api/v1/empresa/update/${params.id}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/empresas");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    };

    useEffect(() => {
        setInput({
            nome: singleEmpresa?.nome || "",
            descricao: singleEmpresa?.descricao || "",
            telefone: singleEmpresa?.telefone || "",
            instagram: singleEmpresa?.instagram || "",
            endereco: singleEmpresa?.endereco || "",
            file: null
        });
    }, [singleEmpresa]);

    return (
        <div>
            <Navbar />
            <div className='max-w-4xl mx-auto my-10 p-4 sm:p-6 bg-white shadow-lg rounded-lg'>
                <form onSubmit={submitHandler} className='space-y-6'>
                    <div className='flex items-center gap-4 mb-6'>
                        <Button variant="ghost" onClick={() => navigate("/admin/empresas")} className='flex items-center gap-2 text-gray-500'>
                            <ArrowLeft />
                            <span>Voltar</span>
                        </Button>
                        <h1 className='font-bold text-2xl sm:text-3xl'>Configuração da Empresa</h1>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div>
                            <Label htmlFor="nome">Nome da empresa</Label>
                            <Input
                                id="nome"
                                type="text"
                                name="nome"
                                value={input.nome}
                                onChange={changeEventHandler}
                                placeholder="Digite o nome da empresa"
                            />
                        </div>
                        <div>
                            <Label htmlFor="descricao">Descrição</Label>
                            <Input
                                id="descricao"
                                type="text"
                                name="descricao"
                                value={input.descricao}
                                onChange={changeEventHandler}
                                placeholder="Digite a descrição"
                            />
                        </div>
                        <div>
                            <Label htmlFor="telefone">Telefone</Label>
                            <Input
                                id="telefone"
                                type="text"
                                name="telefone"
                                value={input.telefone}
                                onChange={changeEventHandler}
                                placeholder="Digite o telefone"
                            />
                        </div>
                        <div>
                            <Label htmlFor="instagram">Instagram</Label>
                            <Input
                                id="instagram"
                                type="text"
                                name="instagram"
                                value={input.instagram}
                                onChange={changeEventHandler}
                                placeholder="Digite o Instagram"
                            />
                        </div>
                        <div>
                            <Label htmlFor="endereco">Endereço</Label>
                            <Input
                                id="endereco"
                                type="text"
                                name="endereco"
                                value={input.endereco}
                                onChange={changeEventHandler}
                                placeholder="Digite o endereço"
                            />
                        </div>
                        <div>
                            <Label htmlFor="file">Logo</Label>
                            <Input 
                                id="file"
                                accept="image/*" 
                                type="file"
                                onChange={changeFileHandler}
                            />
                        </div>
                    </div>
                    <Button type="submit" className="w-full mt-6 bg-[#0D5C63] hover:bg-[#44A1A0]">Atualizar</Button>
                </form>
            </div>
        </div>
    );
};

export default EmpresaSetup;
