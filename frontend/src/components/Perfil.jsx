import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import { Avatar, AvatarImage } from './ui/avatar';
import { Contact, Mail, Pen } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import useGetAppliedProdutos from '@/hooks/useGetAppliedProdutos';
import AppliedProdutoTable from './AppliedProdutoTable';
import { UpdatePerfilDialog } from './UpdatePerfilDialog';
import Footer from './shared/Footer';

const Perfil = () => { 
    useGetAppliedProdutos();
    const [open, setOpen] = useState(false);
    const { usuario } = useSelector(store => store.auth);
    const navigate = useNavigate();
   
    useEffect(() => {
        if (!usuario) {
            navigate("/");
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            {/* Hero com imagem de fundo */}
            <div className="relative bg-gradient-to-r from-gray-700 to-gray-900 text-white h-64 flex items-center justify-center shadow-lg">
                <div className="absolute inset-0 bg-[#0D5C63] opacity-50"></div>
                <div className="relative flex flex-col items-center gap-4">
                    {/* Avatar com animação */}
                    <Avatar className="h-32 w-32 border-4 border-white shadow-lg transition-transform transform hover:scale-105">
                        <AvatarImage src={usuario?.perfil?.fotoPerfil} alt="perfil" />
                    </Avatar>
                    {/* Informações principais do usuário */}
                    <h1 className="text-4xl font-bold">{usuario?.nome_completo}</h1>
                    <p className="text-gray-300">{usuario?.perfil?.bio ? usuario?.perfil?.bio : 'Adicione sua biografia aqui'}</p>
                </div>
                {/* Botão de editar perfil */}
                <Button
                    onClick={() => setOpen(true)}
                    className='absolute top-5 right-5 bg-white hover:bg-[#e6e6e6] text-[#0D5C63] rounded-full p-3'
                >
                    <Pen className="h-5 w-5" />
                </Button>
            </div>

            {/* Seções com cartões */}
            <div className="flex flex-col items-center space-y-8 mt-8">
                {/* Cartão de Informações de Contato */}
                <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Informações de Contato</h2>
                    <div className='flex flex-col gap-4 text-gray-600'>
                        <div className='flex items-center gap-4'>
                            <Mail className='h-6 w-6 text-gray-400' />
                            <span className='text-lg'>{usuario?.email}</span>
                        </div>
                        <div className='flex items-center gap-4'>
                            <Contact className='h-6 w-6 text-gray-400' />
                            <span className='text-lg'>{usuario?.telefone}</span>
                        </div>
                    </div>
                </div>

                {/* Seção de Produtos de Interesse */}
                <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-8 transition-transform transform hover:scale-105">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Produtos de Interesse</h2>
                    <AppliedProdutoTable />
                </div>
            </div>

            {/* Modal de Atualização de Perfil */}
            <UpdatePerfilDialog open={open} setOpen={setOpen} />

            <Footer className="mt-auto" />
        </div>
    );
}

export default Perfil;
