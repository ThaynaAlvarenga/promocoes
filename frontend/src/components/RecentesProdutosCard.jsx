import React from 'react';
import { FaCheckCircle } from 'react-icons/fa'; // Biblioteca para estrelas
import { Button } from './ui/button';

const RecentesProdutosCard = ({ produto }) => {

  const calcularDesconto = (preco, precoPromocional) => {
    if (!preco || !precoPromocional || preco <= 0) return 0;
    return Math.round(((preco - precoPromocional) / preco) * 100);
  };

  const desconto = calcularDesconto(produto?.preco, produto?.precoPromocional);

  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer relative">
      <div className="relative">
        <img
          src={produto?.images?.[0] || 'https://via.placeholder.com/150'}
          alt={produto?.nome_produto}
          className="w-full h-48 object-cover rounded-md"
        />

        {/* Balão informativo de desconto */}
        {desconto > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold py-1 px-2 rounded-full">
            {desconto}% OFF
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className="flex items-center"> {/* Adiciona flex e items-center */}
          <h1 className="font-medium text-lg">{produto?.empresa?.nome}</h1>
          <FaCheckCircle className="text-green-500 h-5 w-5 ml-2" />
        </div>
        <p className="text-sm text-gray-500">Avaré</p>
      </div>
      <div className="mt-2">
        <h1 className="font-bold text-lg my-2">{produto?.nome_produto}</h1>
        <p className="text-sm text-gray-600">{produto?.categorias}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="text-lg sm:text-xl font-bold text-[#0D5C63]">
          Por {produto?.precoPromocional?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </span>
        <span className="text-lg font-normal text-gray-500 line-through">
          De {produto?.preco?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </span>
        <Button className="bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-full">Saber Mais</Button>
      </div>
    </div>
  );
};

export default RecentesProdutosCard;
