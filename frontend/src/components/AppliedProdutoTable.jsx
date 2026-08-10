import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { Badge } from "./ui/badge"; 
import { useEffect, useState } from "react";
import useGetAppliedProdutos from "@/hooks/useGetAppliedProdutos";

const AppliedProdutoTable = () => {
    useGetAppliedProdutos();

    const { allAppliedProdutos } = useSelector(store => store.interesse);

    const produtos = Array.isArray(allAppliedProdutos)
        ? allAppliedProdutos.filter((appliedProduto) => appliedProduto?.produto)
        : [];

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('pt-BR', options);
    };

    // Estado para paginação
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    // Calcular índices de início e fim
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = produtos.slice(indexOfFirstItem, indexOfLastItem);

    // Total de páginas
    const totalPages = Math.ceil(produtos.length / itemsPerPage);

    // Funções de navegação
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
        <div className="max-w-5xl mx-auto mt-10 px-6 sm:px-4 mb-12">
            <div className="shadow-md rounded-xl bg-white">
                <Table className="min-w-full table-auto bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <TableHeader className="bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800">
                        <TableRow className="border-b-2 border-gray-300">
                            <TableHead className="p-5 text-left text-sm font-bold uppercase tracking-wide">
                                Data
                            </TableHead>
                            <TableHead className="p-5 text-left text-sm font-bold uppercase tracking-wide">
                                Nome do Produto
                            </TableHead>
                            <TableHead className="p-5 text-left text-sm font-bold uppercase tracking-wide">
                                Empresa
                            </TableHead>
                            <TableHead className="p-5 text-left text-sm font-bold uppercase tracking-wide">
                                Status
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentItems.length > 0 ? (
                            currentItems.map((appliedProduto) => (
                                <TableRow
                                    key={appliedProduto?._id}
                                    className="hover:bg-gray-50 transition-transform transform hover:scale-[1.02] border-b border-gray-200 last:border-b-0"
                                >
                                    <TableCell className="p-5 text-sm font-medium text-gray-600">
                                        {formatDate(appliedProduto?.createdAt)}
                                    </TableCell>
                                    <TableCell className="p-5 text-sm font-medium text-gray-700">
                                        {appliedProduto?.produto?.nome_produto}
                                    </TableCell>
                                    <TableCell className="p-5 text-sm font-medium text-gray-600">
                                        {appliedProduto?.produto?.empresa?.nome}
                                    </TableCell>
                                    <TableCell className="p-5 text-sm font-medium">
                                        <Badge
                                            className={`px-3 py-1 text-white rounded-full text-xs font-semibold tracking-wider ${
                                                appliedProduto?.status === 'sem estoque'
                                                    ? 'bg-red-500'
                                                    : appliedProduto?.status === 'pendente'
                                                    ? 'bg-yellow-500'
                                                    : appliedProduto?.status === 'com estoque'
                                                    ? 'bg-green-500'
                                                    : 'bg-gray-500' 
                                            }`}
                                        >
                                            {appliedProduto?.status?.toUpperCase() || 'N/A'}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan="4"
                                    className="text-center p-6 text-gray-500 font-medium"
                                >
                                    Nenhum produto aplicado encontrado
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Controles de Paginação */}
            <div className="flex justify-center mt-6 space-x-2">
                <button
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className="font-semibold px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg disabled:bg-gray-300 transition duration-200"
                >
                    Anterior
                </button>
                <span className="px-4 py-2 text-gray-700">
                    Página {currentPage} de {totalPages}
                </span>
                <button
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className="font-semibold px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg disabled:bg-gray-300 transition duration-200"
                >
                    Próxima
                </button>
            </div>
        </div>
    );
};

export default AppliedProdutoTable;
