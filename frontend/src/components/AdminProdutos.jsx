import React, { useEffect, useState } from 'react'
import useGetAllAdminProdutos from '@/hooks/useGetAllAdminProdutos';
import Navbar from './shared/Navbar';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchAdminProdutos } from '@/redux/produtoSlice';
import AdminProdutosTable from './AdminProdutosTable';
import Footer from './shared/Footer';

function AdminProdutos() {
    useGetAllAdminProdutos();
    const [text, setText] = useState(""); 
    const navigate = useNavigate(); 
    const dispatch = useDispatch(); 

    useEffect(() => {
        dispatch(setSearchAdminProdutos(text));
    }, [text, dispatch])
     
    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />
            <div className="container mx-auto p-6 bg-white shadow-lg rounded-lg mt-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                    <Input 
                        value={text} 
                        onChange={(e) => setText(e.target.value)} 
                        className="flex-grow md:w-1/3" 
                        placeholder="Filtrar por nome" 
                    />
                    <Button  
                        className='font-semibold bg-[#0D5C63] hover:bg-[#44A1A0] text-white'
                        onClick={() => navigate("/admin/produtos/create")}
                    >
                        Novos Produtos
                    </Button>
                </div>
                <AdminProdutosTable /> 
            </div>
            <Footer/>
        </div>
    )
}

export default AdminProdutos
