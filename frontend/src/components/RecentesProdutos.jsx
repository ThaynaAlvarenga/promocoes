import React from 'react';
import { Link } from 'react-router-dom';
import RecentesProdutosCard from './RecentesProdutosCard';
import { useSelector } from 'react-redux';

const RecentesProdutos = () => {
    const { allProdutos } = useSelector(store => store.produto); 
    return (
        <div className='max-w-7xl mx-auto my-10 px-4'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center'>
                <span className='text-[#0D5C63]'>Ofertas Exclusivas! </span> Confira Agora Mesmo!
            </h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5'>
                {
                    allProdutos && allProdutos?.slice(0, 9).map(produto => (
                        <Link key={produto._id} to={`/descricao/${produto?._id}`}>
                            <RecentesProdutosCard produto={produto} />
                        </Link>
                    )) 
                }
            </div>
        </div>
    )
}

export default RecentesProdutos;
