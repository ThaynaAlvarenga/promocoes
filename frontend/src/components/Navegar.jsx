import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Produto from './Produto';
import Footer from './shared/Footer';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import FilterCard from './FilterCard'; 
 
const Favoritos = () => {
  const [favoritos, setFavoritos] = useState([]);
  const [filteredFavoritos, setFilteredFavoritos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 30; 

  const { usuario } = useSelector((store) => store.auth);
  const { searchText } = useSelector((store) => store.produto);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchFavoritos = async () => {
      if (!usuario?._id) return;
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get(`http://localhost:8000/api/v1/usuario/favoritos/${usuario._id}`, { timeout: 5000 });

        if (Array.isArray(res.data)) {
          setFavoritos(res.data);
          setFilteredFavoritos(res.data);
        } else {
          setError("Estrutura de dados inesperada na resposta");
        }
      } catch (error) {
        setError("Erro ao carregar favoritos do usuário");
        console.log("Erro na requisição:", error);
      } finally {
        setLoading(false);
      }
    };

    if (usuario?._id) {
      fetchFavoritos();
    }
  }, [usuario?._id]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const totalPages = Math.ceil(filteredFavoritos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentFavoritos = filteredFavoritos.slice(startIndex, startIndex + itemsPerPage);

  if (!usuario) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Você não está logado</h2>
            <p className="text-gray-500">Por favor, faça login para acessar seus favoritos.</p>
            <Link to="/login" className="mt-4 inline-block px-4 py-2 rounded-md bg-[#0D5C63] hover:bg-[#44A1A0] text-white transition">
              Fazer Login
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto mt-5 mb-5 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl mr-2 font-semibold">
            Meus Favoritos ({filteredFavoritos.length})
          </h1>
          <div className="lg:w-[200px]">
            <FilterCard />
          </div>
        </div>

        <div className="border-b border-gray-300 mb-4" />

        {loading && <div className="text-center text-gray-500">Carregando favoritos...</div>}
        {error && <div className="text-center text-red-500">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {currentFavoritos.length > 0 ? (
            currentFavoritos.map((produto) => (
              <motion.div
                key={produto._id}
                className="rounded-lg shadow-lg bg-white p-4 hover:shadow-xl transition-shadow duration-300 ease-in-out"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <Link>
                  <Produto produto={produto} />
                </Link>
              </motion.div>
            ))
          ) : (
            !loading && (
              <div className="col-span-full text-center text-gray-500">
                Nenhum produto nos favoritos.
              </div>
            )
          )}
        </div>

        {/* Paginação */}
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
          >
            Anterior
          </button>
          <span className="text-gray-700">
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
          >
            Próxima
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Favoritos;
