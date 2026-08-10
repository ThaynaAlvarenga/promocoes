import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { FaRegHeart, FaHeart, FaCheckCircle } from 'react-icons/fa';
import { Avatar, AvatarImage } from './ui/avatar';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const Produto = ({ produto }) => {

    const [isFavorited, setIsFavorited] = useState(false);
    const { usuario } = useSelector((store) => store.auth);

    const fetchFavoritos = async () => {
        if (!usuario?._id) return; 

        try {
            axios.defaults.withCredentials = true;
            const res = await axios.get(`http://localhost:8000/api/v1/usuario/favoritos/${usuario._id}`);
            if (Array.isArray(res.data)) {
                const isFavoritedItem = res.data.some(fav => fav._id === produto._id);
                setIsFavorited(isFavoritedItem);
            }
        } catch (error) {
            console.error("Erro ao carregar favoritos:", error);
        }
    };

    useEffect(() => {
        fetchFavoritos();
    }, [usuario?._id]);

    const toggleFavoriteHandler = async () => {
        if (!usuario) {
            toast.error("É necessário estar logado para adicionar aos favoritos.");
            return;
        }

        const novoEstado = !isFavorited;
        setIsFavorited(novoEstado);

        try {
            axios.defaults.withCredentials = true;
            const endpoint = novoEstado
                ? 'http://localhost:8000/api/v1/usuario/favoritos/adicionar'
                : 'http://localhost:8000/api/v1/usuario/favoritos/remover';

            const res = await axios.post(endpoint, {
                userId: usuario._id,
                produtoId: produto._id,
            });

            if (res.status !== 200) {
                throw new Error(novoEstado ? "Erro ao adicionar aos favoritos" : "Erro ao remover dos favoritos");
            }

            toast.success(res.data.message);
        } catch (error) {
            setIsFavorited(!novoEstado);
            toast.error("Erro ao atualizar favoritos.");
            console.error("Erro na requisição:", error);
        }
    };

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentDate = new Date();
        const timeDifference = currentDate - createdAt;
        return Math.floor(timeDifference / (1000 * 24 * 3600));
    };

    const calcularDesconto = (preco, precoPromocional) => {
        if (!preco || !precoPromocional || preco <= 0) return 0;
        return Math.round(((preco - precoPromocional) / preco) * 100);
    };

    const desconto = calcularDesconto(produto?.preco, produto?.precoPromocional);

    return (
        <div className='p-6 sm:p-8 rounded-lg shadow-md bg-white border border-gray-200 hover:shadow-xl transition-all duration-300 ease-in-out'>
            {/* Cabeçalho */}
            <div className='flex items-center justify-between mb-4'>
                <p className='text-xs sm:text-sm text-gray-600'>
                    {daysAgoFunction(produto?.createdAt) === 0 ? 'Hoje' : `${daysAgoFunction(produto?.createdAt)} Dias atrás`}
                </p>
                <button onClick={toggleFavoriteHandler} className="text-2xl">
                    {isFavorited ? (
                        <FaHeart className="text-red-500" /> 
                    ) : (
                        <FaRegHeart className="text-gray-500" /> 
                    )}
                </button>
            </div>

            {/* Informação da Empresa */}
            <div className='flex items-center gap-4 mb-4'>
                <Button size='icon' variant="outline" className="p-2 sm:p-4 rounded-full border-none">
                    <Avatar>
                        <AvatarImage src={produto?.empresa?.logo} className="rounded-full border border-gray-300" />
                    </Avatar>
                </Button>
                <div>
                    {/* Linha com nome e ícone */}
                    <div className='flex items-center'>
                        <h1 className='font-semibold text-lg sm:text-xl text-gray-800'>
                            {produto?.empresa?.nome}
                        </h1>
                        <FaCheckCircle className="text-green-500 h-5 w-5 ml-2" />
                    </div>
                    <p className='text-xs sm:text-sm text-gray-500'>Avaré</p>
                </div>
            </div> 

            {/* Detalhes do Produto */}
            <div className='mb-4 relative'>
                <h1 className='font-bold text-xl sm:text-2xl text-gray-900 mb-2'>{produto?.nome_produto}</h1>
                <p className='text-sm sm:text-base text-gray-600 mb-2'>{produto?.categorias}</p>
                <div className="relative">
                    <Link key={produto._id} to={`/descricao/${produto?._id}`}>
                        <img
                            src={produto?.images?.[0] || 'https://via.placeholder.com/300'}
                            className="w-full h-64 object-cover rounded-md mt-2 shadow-lg transition-transform transform hover:scale-105"
                            alt={produto?.nome_produto}
                        />
                    </Link>
                    {/* Balão informativo de desconto */}
                    {desconto > 0 && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                            {desconto}% OFF
                        </div>
                    )}
                </div>
            </div>

            {/* Preço */}
            <div className='flex items-center space-x-2'>
                <span className="text-lg sm:text-xl font-bold text-[#0D5C63]">
                    Por {produto?.precoPromocional?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
                <span className="text-lg font-normal text-gray-500 line-through">
                    De {produto?.preco?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
            </div>
        </div>
    );
};

export default Produto;
