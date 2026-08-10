import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { setSingleProdutoById } from '@/redux/produtoSlice';
import { setSingleEmpresa } from '@/redux/empresaSlice';
import { useParams } from 'react-router-dom';
import Navbar from './shared/Navbar';
import { FaHeart, FaRegHeart, FaInstagram, FaPhone, FaMapMarkerAlt, FaInfoCircle, FaTags, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { FaShareAlt } from 'react-icons/fa';
import Footer from './shared/Footer';
import Map from './map/map';
import axios from 'axios';
import AvaliacoesPage from './AvaliacoesPage';

const ProdutoDescricao = ({ produto }) => {
  const { singleProdutoById } = useSelector((store) => store.produto);
  const { usuario } = useSelector((store) => store.auth);
  const { singleEmpresa } = useSelector((store) => store.empresa);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const params = useParams();
  const produtoId = params.id;
  const dispatch = useDispatch();

  const fetchFavoritos = async () => {
    if (!usuario?._id) return;

    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get(`http://localhost:8000/api/v1/usuario/favoritos/${usuario._id}`);
      if (Array.isArray(res.data)) {
        const isFavoritedItem = res.data.some(fav => fav._id === singleProdutoById._id);
        setIsFavorited(isFavoritedItem);
      }
    } catch (error) {
      console.error("Erro ao carregar favoritos:", error);
    }
  };

  useEffect(() => {
    fetchFavoritos();
  }, [usuario?._id, singleProdutoById]);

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
        produtoId: singleProdutoById._id,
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

  const applyProdutoHandler = async () => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get(`http://localhost:8000/api/v1/interesse/aplicar/${produtoId}`);
      if (res.data.success) {
        setIsApplied(true);
        const updatedSingleProduto = {
          ...singleProdutoById,
          interesses: [
            ...singleProdutoById.interesses,
            { interessado: usuario?._id },
          ],
        };
        dispatch(setSingleProdutoById(updatedSingleProduto));
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  useEffect(() => {
    if (singleProdutoById && singleProdutoById.empresa) {
      dispatch(setSingleEmpresa(singleProdutoById.empresa));
    }
  }, [singleProdutoById, dispatch]);

  useEffect(() => {
    const fetchProdutoById = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get(`http://localhost:8000/api/v1/produto/get/${produtoId}`);
        if (res.data.success) {
          dispatch(setSingleProdutoById(res.data.produto));
          setIsApplied(
            res.data.produto.interesses.some(
              (interesse) => interesse.interessado === usuario?._id
            )
          );
        }
      } catch (error) {
        console.log('Erro ao buscar o produto por ID', error);
      }
    };
    fetchProdutoById();
  }, [produtoId, dispatch, usuario?._id]);

  if (!singleProdutoById) {
    return <div>Carregando...</div>;
  }


  const limitarDescricao = (descricao, limite) => {
    if (descricao.length > limite) {
      return descricao.substring(0, limite) + '...';
    }
    return descricao;
  };

  const formatarDescricao = (descricao) => {
    return descricao.split('. ').join('.\n');
  };

  const calcularDesconto = (preco, precoPromocional) => {
    if (!preco || !precoPromocional || preco <= 0) return 0;
    return Math.round(((preco - precoPromocional) / preco) * 100);
  };

  const desconto = calcularDesconto(singleProdutoById?.preco, singleProdutoById?.precoPromocional);

  const handleShare = (produto) => {
    const shareUrl = window.location.href; 
    if (navigator.share) {
      navigator.share({
        title: produto.nome_produto,
        url: shareUrl,
      }).then(() => {
        
      }).catch((error) => {
        toast.error('Falha ao compartilhar.');
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success('Link copiado para a área de transferência!');
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        className="max-w-7xl mx-auto my-10 p-6 bg-white rounded-xl shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8">
          {/* Imagem do produto */}
          <div className="lg:w-1/2 mb-6 lg:mb-0 relative">
            <img
              src={
                singleProdutoById?.images && singleProdutoById.images.length > 0
                  ? singleProdutoById.images[0]
                  : 'https://via.placeholder.com/500'
              }
              alt={singleProdutoById?.nome_produto || 'Produto'}
              className="w-full h-auto object-cover rounded-xl shadow-md"
            />
            {/* Balão informativo de desconto */}
            {desconto > 0 && (
              <div className="absolute top-2 right-2 bg-red-600 text-white text-sm font-medium py-1 px-2 rounded-full shadow-lg">
                Economize {desconto}%
              </div>
            )}
          </div>

          {/* Informações do produto */}
          <div className="lg:w-1/2 flex flex-col items-start space-y-6">
            <h1 className="text-4xl font-bold text-gray-800">
              {singleProdutoById?.nome_produto}
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              {limitarDescricao(singleProdutoById?.descricao || '', 100)}
            </p>

            <div className="flex items-center gap-2 text-gray-700">
              <span className="text-sm">Vendido por</span>
              <span className="text-sm font-semibold text-gray-800">{singleEmpresa?.nome}</span>
              <FaCheckCircle className="text-green-500 h-5 w-5" />
            </div> 

            {/* Preço e desconto */}
            <div className="space-y-1">
              <h2 className="text-lg text-gray-500 line-through">
                De {singleProdutoById?.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h2>
              <h2 className="text-3xl font-semibold text-[#0D5C63]">
                Por {singleProdutoById?.precoPromocional.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </h2>
            </div>

            {/* Botões de Ações */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 mt-6 w-full">
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleFavoriteHandler}
                  className={`flex items-center justify-center w-12 h-12 rounded-full border ${isFavorited ? 'bg-red-100 border-red-300' : 'bg-gray-100 border-gray-300'} text-2xl shadow-sm`}
                >
                  {isFavorited ? (
                    <FaHeart className="text-red-500" />
                  ) : (
                    <FaRegHeart className="text-gray-500" />
                  )}
                </button>

                <Button
                  onClick={isApplied ? null : applyProdutoHandler}
                  disabled={isApplied}
                  className={`rounded-lg py-2 px-6 text-lg font-medium transition-transform transform hover:scale-105 ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#0D5C63] text-white hover:bg-[#44A1A0]'}`}
                >
                  {isApplied ? 'Interesse Enviado' : 'Manifestar Interesse'}
                </Button>
              </div>
            </div>

            {/* Linha de Separação */}
            <hr className="border-t border-gray-300 mt-8 w-full" />

            {/* Botão de Compartilhamento com Texto e Ícone Alinhados */}
            <div className="flex items-center w-full mt-6 space-x-2 lg:space-x-4">
              <span className="text-gray-700 text-base">Curtiu? Compartilhe esse produto!</span>
              <button
                onClick={() => handleShare(singleProdutoById)}
                className="flex items-center text-gray-700 hover:text-gray-900 transition-colors rounded-lg border border-gray-300 py-2 px-4 shadow-sm"
              >
                <FaShareAlt className="h-6 w-6 mr-2" />
                <span>Compartilhar</span>
              </button>
            </div>

          {/* Linha de Separação */}
          <hr className="border-t border-gray-300 mt-8 w-full" />
            
          </div>
        </div>
      </motion.div>

      <motion.div
        className="max-w-7xl mx-auto my-10 p-6 lg:p-8 bg-white rounded-xl shadow-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Informações do Produto</h2>

        {/* Descrição do Produto */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-[#0D5C63] mb-2 flex items-center">
            <FaInfoCircle className="text-[#44A1A0] mr-2" /> Descrição
          </h3>
          <p className="text-gray-700 leading-relaxed text-justif p-4 rounded-md shadow-sm whitespace-pre-line">
            {formatarDescricao(singleProdutoById?.descricao || '')}
          </p>
        </div>

        {/* Categoria */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-[#0D5C63] mb-2 flex items-center">
            <FaTags className="text-[#44A1A0] mr-2" /> Categoria
          </h3>
          <p className="text-gray-700  p-4 rounded-md shadow-sm">
            {singleProdutoById?.categorias || 'Não especificada'}
          </p>
        </div>
      </motion.div>


      {/* Informações da empresa */}
      <motion.div
        className="max-w-7xl mx-auto my-10 p-4 lg:p-6 bg-white rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row lg:space-x-6">
          {/* Informações da empresa */}
          <div className="lg:w-1/2 space-y-6">
            {/* Logo da Empresa */}
            <div className="w-32 h-32 bg-gray-200 rounded-full overflow-hidden shadow-md">
              <img
                src={singleEmpresa?.logo || 'https://via.placeholder.com/128'}
                alt={singleEmpresa?.nome || 'Logo da Empresa'}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Nome e Descrição da Empresa */}
            <h2 className="text-2xl font-bold text-gray-900">{singleEmpresa?.nome}</h2>
            <p className="text-gray-600 leading-relaxed">{singleEmpresa?.descricao}</p>

            {/* Contatos e Redes Sociais */}
            <div className="space-y-4">
              <div className="flex items-center">
                <FaInstagram className="h-6 w-6 text-[#E4405F] mr-3" />
                <a
                  href={`https://www.instagram.com/${singleEmpresa?.instagram}`}
                  className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {singleEmpresa?.instagram || 'instagram'}
                </a>
              </div>

              <div className="flex items-center">
                <FaPhone className="h-6 w-6 text-[#4CAF50] mr-3" />
                <a
                  href={`tel:${singleEmpresa?.telefone}`}
                  className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {singleEmpresa?.telefone || '(00) 00000-0000'}
                </a>
              </div>

              <div className="flex items-center">
                <FaMapMarkerAlt className="h-6 w-6 text-[#c51c1c] mr-3" />
                <a
                  href={`https://maps.google.com/?q=${singleEmpresa?.endereco}`}
                  className="text-lg text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {singleEmpresa?.endereco || 'Endereço da Empresa'}
                </a>
              </div>
            </div>
          </div>

          {/* Mapa exibindo rota para a loja */}
          <div className="lg:w-1/2 my-8 lg:my-0">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(singleEmpresa?.endereco)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Map storeAddress={singleEmpresa?.endereco} />
            </a>
          </div>
        </div>
      </motion.div>
      <Footer />
    </>
  );
};

export default ProdutoDescricao;
