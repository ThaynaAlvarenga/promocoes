import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiAlertCircle } from 'react-icons/fi'; 

const Produtonotfound = () => { 
  return (
    <div className='flex-1 flex flex-col items-center justify-center mx-auto py-10 px-4 sm:px-6 lg:px-8'>
      {/* Ícone de não encontrado */}
      <motion.div
        className='mb-6'
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4 }}
      >
        <FiAlertCircle className="text-red-500 text-9xl" /> 
      </motion.div>
      
      {/* Mensagem informativa */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center flex flex-col items-center"
      >
        <h1 className='text-2xl sm:text-3xl font-bold text-gray-800 mb-2'>
          Ops! Nenhum produto encontrado.
        </h1>
        <p className='text-gray-600 mb-6'>
          Tente ajustar seus filtros ou realizar uma nova busca.
        </p>
        
        {/* Botão para voltar ou redefinir */}
        <Link to="/" className="inline-block bg-[#0D5C63] hover:bg-[#10737c] text-white font-semibold py-2 px-4 rounded-md shadow-md transition-colors duration-300 ease-in-out">
          Voltar à página inicial
        </Link>
      </motion.div>
    </div>
  );
}

export default Produtonotfound;
