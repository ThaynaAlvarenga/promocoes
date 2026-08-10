import React, { useState, useEffect } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import Navbar from '../shared/Navbar';
import { Button } from '../ui/button';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from '@/redux/authSlice';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const EditProduto = () => {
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
    const { empresas } = useSelector(store => store.empresa);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchProduto = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/api/v1/produto/get/${id}`);
                setInput({
                    nome_produto: response.data.produto.nome_produto,
                    descricao: response.data.produto.descricao,
                    categorias: response.data.produto.categorias.join(","),
                    preco: response.data.produto.preco,
                    precoPromocional: response.data.produto.precoPromocional || "",
                    endereco: response.data.produto.endereco,
                    empresaId: response.data.produto.empresa._id
                });
            } catch (error) {
                console.error("Erro ao buscar o produto:", error);
                toast.error("Erro ao buscar o produto.");
            }
        };
        fetchProduto();
    }, [id]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const handleSelectChange = (value) => {
        const selectedEmpresa = empresas.find(empresa => empresa.nome.toLowerCase() === value);
        setInput({ ...input, empresaId: selectedEmpresa._id });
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
            const res = await axios.put(`http://localhost:8000/api/v1/produto/update/${id}`, formData, {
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
            console.log("Erro ao atualizar:", error);
            toast.error(error.response?.data?.message || "Erro ao atualizar o produto.");
        } finally {
            dispatch(setLoading(false));
        }
    }

    return (
        <div>
            <Navbar />
            <div className='flex flex-col items-center px-4 py-10 max-w-4xl mx-auto'>
                <div className='bg-white shadow-lg rounded-lg p-8 w-full'>
                    <Button variant="ghost" onClick={() => navigate("/admin/produtos")} className='flex items-center gap-2 text-gray-500 mb-6'>
                        <ArrowLeft />
                        <span>Voltar</span>
                    </Button>
                    <h1 className='text-2xl font-semibold mb-6'>Editar Produto</h1>
                    <form onSubmit={submitHandler} className='space-y-4'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div>
                                <Label>Título do Produto</Label>
                                <Input
                                    type="text"
                                    name="nome_produto"
                                    value={input.nome_produto}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Descrição</Label>
                                <Input
                                    type="text"
                                    name="descricao"
                                    value={input.descricao}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Categoria</Label>
                                <Input
                                    type="text"
                                    name="categorias"
                                    value={input.categorias}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Preço Normal</Label>
                                <Input
                                    type="text"
                                    name="preco"
                                    value={input.preco}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Preço Promocional</Label>
                                <Input
                                    type="text"
                                    name="precoPromocional"
                                    value={input.precoPromocional}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Endereço</Label>
                                <Input
                                    type="text"
                                    name="endereco"
                                    value={input.endereco}
                                    onChange={changeEventHandler}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Imagens do Produto</Label>
                                <Input
                                    type="file"
                                    name="images"
                                    onChange={handleImageChange}
                                    multiple
                                    className="mt-1"
                                />
                            </div>
                            {empresas.length > 0 && (
                                <div>
                                    <Label>Empresa</Label>
                                    <Select onValueChange={handleSelectChange} value={empresas.find(empresa => empresa._id === input.empresaId)?.nome.toLowerCase()}>
                                        <SelectTrigger className="w-full">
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
                                </div>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className='w-full mt-6 bg-[#0D5C63] hover:bg-[#44A1A0]'
                        >
                            Salvar Alterações
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default EditProduto;
