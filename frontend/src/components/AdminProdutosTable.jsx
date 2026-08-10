import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit2, Eye, MoreHorizontal, Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion"; 
import axios from 'axios';
import { removeProduto } from "@/redux/produtoSlice";
import { toast } from 'sonner';
import dayjs from "dayjs";

const AdminProdutosTable = () => {
    const { adminProdutos, searchAdminProdutos } = useSelector(store => store.produto);
    const { usuario } = useSelector((store) => store.auth);
    const [filterProduto, setFilterProduto] = useState(adminProdutos);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5; 
    const navigate = useNavigate(); 
    const dispatch = useDispatch();

    useEffect(() => {
        const filterData = adminProdutos && adminProdutos.filter((produto) => {
            if (produto.criadoPor !== usuario._id) return false;  

            if (!searchAdminProdutos) return true;

            const empresaNome = produto?.empresa?.nome?.toLowerCase() || "";
            const produtoNome = produto?.nome_produto?.toLowerCase() || "";

            return empresaNome.includes(searchAdminProdutos.toLowerCase()) ||
                   produtoNome.includes(searchAdminProdutos.toLowerCase());
        });

        setFilterProduto(filterData);
    }, [adminProdutos, searchAdminProdutos, usuario._id]);

    const handleDelete = async (produtoId) => {
        try {
            await axios.delete(`http://localhost:8000/api/v1/produto/delete/${produtoId}`);
            dispatch(removeProduto(produtoId));
            toast.success('Produto removido com sucesso!');
        } catch (error) {
            console.error("Erro ao deletar o produto:", error);
            toast.error('Erro ao remover o produto. Tente novamente.');
        }
    };

    const formatDate = (dateString) => {
        return dayjs(dateString).format("DD/MM/YYYY");
    };

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = filterProduto?.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filterProduto?.length / itemsPerPage);

    return (
        <div className="overflow-x-auto">
            <Table className="min-w-full bg-white shadow-md rounded-lg">
                <TableCaption className="text-gray-500">Lista de seus produtos publicados recentemente</TableCaption>
                <TableHeader>
                    <TableRow className="bg-gray-100 border-b border-gray-200">
                        <TableHead className="p-4 text-left">Nome da empresa</TableHead>
                        <TableHead className="p-4 text-left">Nome Produto</TableHead>
                        <TableHead className="p-4 text-left">Data</TableHead>
                        <TableHead className="p-4 text-right">Ação</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentItems && currentItems.map((produto) => (
                        <motion.tr
                            initial={{ opacity: 0.8 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0.8 }}
                            transition={{ duration: 0.3 }}
                            key={produto?._id}
                            className="hover:bg-gray-50"
                        >
                            <TableCell className="p-4">{produto?.empresa?.nome}</TableCell>
                            <TableCell className="p-4">{produto?.nome_produto}</TableCell>
                            <TableCell className="p-4">{formatDate(produto?.createdAt)}</TableCell>
                            <TableCell className="p-4 text-right">
                                <Popover>
                                    <PopoverTrigger>
                                        <MoreHorizontal className="text-gray-600 hover:text-gray-800 cursor-pointer" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-40 p-2 bg-white border border-gray-200 shadow-lg rounded-lg">
                                        <div 
                                            onClick={() => navigate(`/admin/produtos/${produto?._id}/editar`)}
                                            className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100 rounded-lg"
                                        >
                                            <Edit2 className="text-blue-600" />
                                            <span>Editar</span>
                                        </div>
                                        <div 
                                            onClick={() => navigate(`/admin/produtos/${produto?._id}/interesse`)}
                                            className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100 rounded-lg mt-2"
                                        >
                                            <Eye className="text-green-600" />
                                            <span>Interessados</span>
                                        </div>
                                        <div 
                                            onClick={() => handleDelete(produto?._id)}
                                            className="flex items-center gap-2 p-2 cursor-pointer text-red-600 hover:bg-red-50 rounded-lg mt-2"
                                        >
                                            <Trash2 />
                                            <span>Apagar</span>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </motion.tr>
                    ))}
                </TableBody>
            </Table>
            {/* Controles de paginação */}
            <div className="flex justify-between items-center mt-4">
                <button 
                    disabled={currentPage === 1} 
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
                >
                    Anterior
                </button>
                <span>Página {currentPage} de {totalPages}</span>
                <button 
                    disabled={currentPage === totalPages} 
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
                >
                    Próximo
                </button>
            </div>
        </div>
    );
};

export default AdminProdutosTable;
