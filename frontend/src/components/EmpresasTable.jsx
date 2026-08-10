import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarImage } from "./ui/avatar";
import { removeEmpresa } from "@/redux/empresaSlice";
import axios from "axios";
import Footer from './shared/Footer';
import { toast } from "sonner";
import { useDispatch } from 'react-redux';
import dayjs from "dayjs";

const EmpresasTable = () => {
    const { empresas, searchEmpresaByText } = useSelector(store => store.empresa);
    const [filterEmpresa, setFilterEmpresa] = useState(empresas);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5; 
    const totalPages = Math.ceil(filterEmpresa?.length / itemsPerPage);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const filteredEmpresa = empresas && empresas.filter((empresa) => {
            if (!searchEmpresaByText) return true;
            return empresa?.nome?.toLowerCase().includes(searchEmpresaByText.toLowerCase());
        });
        setFilterEmpresa(filteredEmpresa);
    }, [empresas, searchEmpresaByText]);

    const deleteEmpresaHandler = async (empresaId) => {
        try {
            await axios.delete(`http://localhost:8000/api/v1/empresa/delete/${empresaId}`);
            dispatch(removeEmpresa(empresaId));
            toast.success("Empresa deletada com sucesso.");
        } catch (error) {
            console.log(error);
            toast.error("Erro ao deletar a empresa. Tente novamente.");
        }
    };

    const formatDate = (dateString) => {
        return dayjs(dateString).format("DD/MM/YYYY");
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const paginatedEmpresas = filterEmpresa?.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="overflow-x-auto">
            <Table className="min-w-full bg-white shadow-md rounded-lg">
                <TableCaption className="text-gray-500">Lista de suas empresas registradas recentemente</TableCaption>
                <TableHeader>
                    <TableRow className="bg-gray-100 border-b border-gray-200">
                        <TableHead className="p-4 text-left">Logo</TableHead>
                        <TableHead className="p-4 text-left">Nome</TableHead>
                        <TableHead className="p-4 text-left">Data</TableHead>
                        <TableHead className="p-4 text-right">Ação</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedEmpresas?.map((empresa) => (
                        <motion.tr
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0.5 }}
                            transition={{ duration: 0.3 }}
                            key={empresa._id}
                            className="hover:bg-gray-50 transition-colors"
                        >
                            <TableCell className="p-4">
                                <Avatar>
                                    <AvatarImage src={empresa?.logo} alt={`${empresa?.nome} logo`} />
                                </Avatar>
                            </TableCell>
                            <TableCell className="p-4">{empresa?.nome}</TableCell>
                            <TableCell className="p-4">{formatDate(empresa?.createdAt)}</TableCell>
                            <TableCell className="p-4 text-right">
                                <Popover>
                                    <PopoverTrigger>
                                        <MoreHorizontal className="text-gray-600 hover:text-gray-800 cursor-pointer" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-40 p-2 bg-white border border-gray-200 shadow-lg rounded-lg">
                                        <div
                                            onClick={() => navigate(`/admin/empresas/${empresa._id}`)}
                                            className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100 rounded-lg"
                                        >
                                            <Edit2 className="text-blue-600" />
                                            <span className="text-gray-800">Editar</span>
                                        </div>
                                        <div
                                            onClick={() => deleteEmpresaHandler(empresa._id)}
                                            className="flex items-center gap-2 p-2 cursor-pointer text-red-600 hover:bg-red-50 rounded-lg"
                                        >
                                            <Trash2 />
                                            <span>Deletar</span>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </motion.tr>
                    ))}
                </TableBody>
            </Table>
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
    );
};

export default EmpresasTable;
