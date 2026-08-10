import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import { Input } from './ui/input'
import { Button } from './ui/button'
import EmpresasTable from './EmpresasTable'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import useGetAllEmpresas from '@/hooks/useGetAllEmpresas'
import { setSearchEmpresaByText } from '@/redux/empresaSlice'
import Footer from './shared/Footer'

const Empresas = () => {
    useGetAllEmpresas();
    const [text, setText] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSearchEmpresaByText(text));
    }, [text, dispatch]);

    return (
        <div className="min-h-screen bg-gray-100"> 
            <Navbar />
            <div className="container mx-auto p-6 bg-white shadow-lg rounded-lg mt-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                    <Input 
                        value={text} 
                        onChange={(e) => setText(e.target.value)} 
                        className="flex-grow md:w-1/2" 
                        placeholder="Filtrar por nome" 
                    />
                    <Button 
                        className='font-semibold bg-[#0D5C63] hover:bg-[#44A1A0] text-white'
                        onClick={() => navigate("/admin/empresas/create")}
                    >
                        Nova Empresa
                    </Button>
                </div>
                <EmpresasTable />
            </div>
            <Footer/>
        </div>
    ) 
}

export default Empresas
