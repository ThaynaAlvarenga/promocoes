import React, { useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import Navbar from '../shared/Navbar';
import { Button } from '../ui/button';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from '@/redux/authSlice';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const ProdutosCreate = () => {
    const [input, setInput] = useState({
        nome_produto: "",
        descricao: "",
        categorias: "",
        preco: "",
        precoPromocional: "", 
        endereco: "",
        empresaId: ""
    });
    const [images, setImages] = useState([]);
    const { empresas = [] } = useSelector(store => store.empresa);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const handleSelectChange = (value) => {
        const selectedEmpresa = empresas.find(empresa => empresa.nome.toLowerCase() === value);
        if (selectedEmpresa) {
            setInput({ ...input, empresaId: selectedEmpresa._id });
        }
    }

    const handleImageChange = (e) => {
        setImages(e.target.files);
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nome_produto', input.nome_produto);
        formData.append('descricao', input.descricao);
        formData.append('categorias', input.categorias);
        formData.append('preco', input.preco);
        formData.append('precoPromocional', input.precoPromocional);
        formData.append('endereco', input.endereco);
        formData.append('empresaId', input.empresaId);

        for (let i = 0; i < images.length; i++) {
            formData.append('images', images[i]);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`http://localhost:8000/api/v1/produto/post`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/produtos");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Erro desconhecido');
        } finally {
            dispatch(setLoading(false));
        }
        setInput({
            nome_produto: "",
            descricao: "",
            categorias: "",
            preco: "",
            precoPromocional: "", 
            endereco: "",
            empresaId: ""
        });
        setImages([]);
    }

    return (
        <div>
            <Navbar />
            <div className='flex flex-col items-center px-4 py-10 max-w-4xl mx-auto'>
                <div className='bg-white shadow-lg rounded-lg p-8 w-full'>
                    <h1 className='text-2xl font-semibold mb-4'>Criação de Produto</h1>
                    <form onSubmit={submitHandler} className='space-y-4'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div className='col-span-1'>
                                <Label>Nome do Produto</Label>
                                <Input
                                    type="text"
                                    name="nome_produto"
                                    value={input.nome_produto}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Descrição</Label>
                                <Input
                                    type="text"
                                    name="descricao"
                                    value={input.descricao}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Categoria</Label>
                                <Input
                                    type="text"
                                    name="categorias"
                                    value={input.categorias}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Preço Normal</Label>
                                <Input
                                    type="text"
                                    name="preco"
                                    value={input.preco}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Preço Promocional</Label> 
                                <Input
                                    type="text"
                                    name="precoPromocional"
                                    value={input.precoPromocional}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Endereço</Label>
                                <Input
                                    type="text"
                                    name="endereco"
                                    value={input.endereco}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label>Imagens do Produto</Label>
                                <Input
                                    type="file"
                                    name="images"
                                    onChange={handleImageChange}
                                    multiple
                                    className="mt-1"
                                />
                            </div>
                            <div className='col-span-1'>
                                <Label >Empresa do Produto</Label>
                                {empresas.length > 0 && (
                                    <Select onValueChange={handleSelectChange}>
                                        <SelectTrigger className="w-full mt-1">
                                            <SelectValue placeholder="Selecione a Empresa" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {empresas.map((empresa) => (
                                                    <SelectItem
                                                        key={empresa._id}
                                                        value={empresa.nome.toLowerCase()}
                                                    >
                                                        {empresa.nome}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>
                        </div>
                        <Button
                            type="submit"
                            disabled={empresas.length === 0}
                            className='w-full mt-6 bg-[#0D5C63] hover:bg-[#44A1A0]'
                        >
                            Publicar Produto
                        </Button>
                        {empresas.length === 0 && (
                            <p className='text-red-600 text-xs font-bold text-center mt-4'>
                                *Por favor, registre uma empresa primeiro, antes de postar um produto
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ProdutosCreate;
