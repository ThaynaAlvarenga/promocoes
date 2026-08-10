import React, { useState } from 'react';
import Navbar from './shared/Navbar';
import FilterCard from './FilterCard';
import Produto from './Produto';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Produtonotfound from './Produtonotfound';
import Footer from './shared/Footer';
import useGetAllProdutos from '@/hooks/useGetAllProdutos';

const Produtos = () => {
    useGetAllProdutos(); 

    const { filteredProdutos } = useSelector((store) => store.produto);

    // Estado para controlar a página 
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 30;

    const indexOfLastProduct = currentPage * itemsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
    const currentProducts = filteredProdutos.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(filteredProdutos.length / itemsPerPage);

    const nextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const goToPage = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className='bg-gray-50 min-h-screen'>
            <Navbar />

            <div className='max-w-7xl mx-auto mt-5 mb-5 px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center mb-4'>
                    <h1 className='text-2xl mr-2 font-semibold'>Total de produtos ({filteredProdutos?.length || 0})</h1>
                    <div className='lg:w-[200px]'>
                        <FilterCard />
                    </div>
                </div>

                <div className='border-b border-gray-300 mb-4' />

                <div className='flex-1 h-auto'>
                    {filteredProdutos.length <= 0 ? (
                        <Produtonotfound /> 
                    ) : (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {currentProducts?.map((produto) => (
                                <motion.div
                                    key={produto._id}
                                    className="rounded-lg shadow-lg bg-white p-4 hover:shadow-xl transition-shadow duration-300 ease-in-out"
                                    initial={{ opacity: 0, x: 100 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Link key={produto._id}> 
                                        <Produto produto={produto} />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                <div className='flex justify-center mt-6'>
                    <button 
                        onClick={prevPage} 
                        disabled={currentPage === 1} 
                        className='font-semibold px-4 py-2 bg-[#0D5C63] text-white rounded-lg mr-2 disabled:bg-gray-300'
                    >
                        Anterior
                    </button>
                    <span className='flex items-center'>
                        Página {currentPage} de {totalPages}
                    </span>
                    <button 
                        onClick={nextPage} 
                        disabled={currentPage === totalPages} 
                        className='font-semibold px-4 py-2 bg-[#0D5C63] text-white rounded-lg ml-2 disabled:bg-gray-300'
                    >
                        Próxima
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Produtos;
