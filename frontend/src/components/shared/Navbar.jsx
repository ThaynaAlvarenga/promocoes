import React, { useEffect, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { PerfilPopover } from '../PerfilPopover';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { setSearchText } from '@/redux/produtoSlice';
import { FaRegHeart } from 'react-icons/fa';
import axios from 'axios';

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const { usuario } = useSelector(store => store.auth);
    const [query, setQuery] = useState("");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const procurarProduto = () => {
        dispatch(setSearchText(query));
        navigate("/produtos");
    }

    const [favoritos, setFavoritos] = useState(0);

    useEffect(() => {
        if (usuario) {
            const fetchFavoritos = async () => {
                try {
                    const response = await axios.get(`http://localhost:8000/api/v1/usuario/favoritos/${usuario._id}`);
                    setFavoritos(response.data.length);
                } catch (error) {
                    console.error('Erro ao buscar favoritos:', error);
                }
            };
            fetchFavoritos();
        }
    }, [usuario?._id]);

    return (
        <div className='bg-white p-2 shadow-lg'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16'>
                <div>
                    <h1 className='text-2xl font-bold'>
                        Promoções<span className='text-[#0D5C63]'>Avaré</span>
                    </h1>
                </div>

                {/* Desktop menu */}
                <div className='hidden md:flex items-center gap-12'>
                    <ul className='flex font-medium items-center gap-5'>
                        {
                            usuario && usuario.tipo_usuario === "comerciante" ? (
                                <>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/admin/empresas"}>Empresas</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/admin/produtos"}>Produtos</Link></li>
                                </>
                            ) : (
                                <>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/"}>Home</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/produtos"}>Produtos</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/contato"}>Contato</Link></li>
                                </>
                            )
                        }
                    </ul>

                    {/* visível apenas para usuários consumidores */}
                    {!(usuario && usuario.tipo_usuario === "comerciante") && (
                        <div className='flex w-[100%] shadow-lg border pl-3 border-gray-200 rounded-full items-center gap-4 mx-auto'>
                            <input
                                type="text"
                                name="query"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Pesquisar produtos..."
                                className="outline-none border-none w-full"
                            />
                            <Button onClick={procurarProduto} className='rounded-r-full bg-[#0D5C63] hover:bg-[#158b96]'>
                                <Search className='h-5 w-5' />
                            </Button>
                        </div>
                    )}
                </div>
                {!(usuario && usuario.tipo_usuario === "comerciante") && (
                    <div className='hidden md:flex gap-12'>
                        <ul className='flex font-medium gap-5'>
                            <li className='hover:text-[#0D5C63] cursor-pointer'>
                                <Link to={"/navegar"} className="flex relative">
                                    Favoritos

                                    <FaRegHeart className="h-6 w-6 text-gray-500 ml-1" />

                                    {/* Bolinha de contador de favoritos */}
                                    <span className="absolute top-0 left-24 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center -translate-x-2 -translate-y-2">
                                        {favoritos}
                                    </span>


                                </Link>
                            </li>
                        </ul>
                    </div>
                )}

                <div className='hidden md:flex items-center gap-4'>
                    {
                        !usuario ? (
                            <div className='flex items-center gap-2'>
                                <Link to="/login">
                                    <Button variant={'outline'}>Login</Button>
                                </Link>
                                <Link to="/signup">
                                    <Button className="bg-[#0D5C63] hover:bg-[#168892]">Inscrever-se</Button>
                                </Link>
                            </div>
                        ) : (
                            <PerfilPopover />
                        )
                    }
                </div>

                {/* Mobile menu */}
                <div className='md:hidden'>
                    <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#0D5C63] focus:outline-none">
                        ☰
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className='md:hidden flex flex-col gap-4 p-4'>
                    <ul className='flex flex-col font-medium gap-4'>
                        {
                            usuario && usuario.tipo_usuario === "comerciante" ? (
                                <>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/admin/empresas"}>Empresas</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/admin/produtos"}>Produtos</Link></li>
                                </>
                            ) : (
                                <>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/"}>Home</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/produtos"}>Produtos</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'><Link to={"/contato"}>Contato</Link></li>
                                    <li className='hover:text-[#0D5C63] cursor-pointer'>
                                        <Link to={"/navegar"} className="flex items-center">
                                            Favoritos <FaRegHeart className="text-gray-500 ml-1" />
                                        </Link>
                                    </li>
                                </>
                            )
                        }
                    </ul>
                    {/* Barra de pesquisa móvel - visível apenas para usuários comerciante */}
                    {!(usuario && usuario.tipo_usuario === "comerciante") && (
                        <div className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Buscar produtos..."
                                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0D5C63] text-sm"
                            />
                        </div>
                    )}


                    <div className='flex flex-col items-center gap-4 mt-4'>
                        {
                            !usuario ? (
                                <>
                                    <Link to="/login">
                                        <Button variant={'outline'}>Login</Button>
                                    </Link>
                                    <Link to="/signup">
                                        <Button className="bg-[#0D5C63] hover:bg-[#168892]">Inscrever-se</Button>
                                    </Link>
                                </>
                            ) : (
                                <PerfilPopover />
                            )
                        }
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;
