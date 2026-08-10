import { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { MoreHorizontal, CheckCircle, Loader2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import dayjs from "dayjs";

const shortlistingStatus = ["Com Estoque", "Sem Estoque"];

const InteresseTable = () => {
    const { interessados } = useSelector((store) => store.interesse);
    const [loading, setLoading] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5; 

    useEffect(() => {
        const statusMap = {};
        interessados?.interesses?.forEach((item) => {
            statusMap[item._id] = item.status;

            const savedStatus = localStorage.getItem(`status-${item._id}`);
            if (savedStatus) {
                statusMap[item._id] = savedStatus;
            }
        });
        setSelectedStatus(statusMap);
    }, [interessados]);

    const statusHandler = async (status, id) => {
        try {
            setLoading(id);
            axios.defaults.withCredentials = true;
            const res = await axios.post(
                `http://localhost:8000/api/v1/interesse/status/${id}/update`,
                { status }
            );
            if (res.data.success) {
                setSelectedStatus((prev) => ({ ...prev, [id]: status }));
                localStorage.setItem(`status-${id}`, status); // Salva no localStorage
                toast.success("Status atualizado com sucesso!");
            }
        } catch (error) {
            console.error("Erro ao atualizar o status:", error);
            toast.error(error.response?.data?.message || "Erro ao atualizar o status");
        } finally {
            setLoading(null);
        }
    };

    const formatDate = (dateString) => dayjs(dateString).format("DD/MM/YYYY");

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = interessados?.interesses?.slice(startIndex, endIndex);

    const totalPages = Math.ceil((interessados?.interesses?.length || 0) / itemsPerPage);

    return (
        <motion.div
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="overflow-x-auto bg-white rounded-lg shadow-md p-6"
        >
            <Table className="min-w-full divide-y divide-gray-200 bg-white rounded-lg shadow-sm">
                <TableCaption className="text-gray-600 font-semibold mb-4">
                    Lista de Interessados
                </TableCaption>
                <TableHeader className="bg-gray-100">
                    <TableRow>
                        <TableHead className="font-medium py-3 px-4 text-gray-600">Nome completo</TableHead>
                        <TableHead className="font-medium py-3 px-4 text-gray-600">Email</TableHead>
                        <TableHead className="font-medium py-3 px-4 text-gray-600">Contato</TableHead>
                        <TableHead className="font-medium py-3 px-4 text-gray-600">Data</TableHead>
                        <TableHead className="text-right font-medium py-3 px-4 text-gray-600">Ação</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-200">
                    {currentItems && currentItems.map((item) => (
                        <motion.tr
                            key={item._id}
                            initial={{ opacity: 0.5, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0.5, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="hover:bg-gray-50 transition-all duration-150"
                        >
                            <TableCell className="py-3 px-4 text-gray-800">
                                {item?.interessado?.nome_completo}
                            </TableCell>
                            <TableCell className="py-3 px-4 text-gray-800">
                                {item?.interessado?.email}
                            </TableCell>
                            <TableCell className="py-3 px-4 text-gray-800">
                                {item?.interessado?.telefone}
                            </TableCell>
                            <TableCell className="py-3 px-4 text-gray-800">
                                {formatDate(item?.createdAt)}
                            </TableCell>
                            <TableCell className="py-3 px-4 text-right">
                                <Popover>
                                    <PopoverTrigger className="text-gray-500 hover:text-gray-700 focus:outline-none">
                                        <MoreHorizontal className="w-6 h-6" />
                                    </PopoverTrigger>
                                    <PopoverContent className="w-48 bg-white shadow-lg rounded-md border border-gray-200">
                                        <div className="p-2">
                                            {shortlistingStatus.map((status, index) => (
                                                <div
                                                    onClick={() => statusHandler(status, item?._id)}
                                                    key={index}
                                                    className={`flex items-center gap-2 p-2 cursor-pointer rounded-md transition-all duration-150 ${loading === item._id
                                                            ? "pointer-events-none opacity-50"
                                                            : "hover:bg-gray-100"
                                                        } ${selectedStatus[item._id] === status
                                                            ? status === "Com Estoque"
                                                                ? "bg-green-100 text-green-600"
                                                                : "bg-red-100 text-red-600"
                                                            : "text-gray-700"
                                                        }`}
                                                >
                                                    {loading === item._id ? (
                                                        <Loader2 className="animate-spin h-4 w-4" />
                                                    ) : (
                                                        <CheckCircle className="h-4 w-4" />
                                                    )}
                                                    <span className="text-sm">{status}</span>
                                                </div>
                                            ))}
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
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
                >
                    Anterior
                </button>
                <span>Página {currentPage} de {totalPages}</span>
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-[#0D5C63] hover:bg-[#44A1A0] text-white rounded-lg font-semibold disabled:bg-gray-300 transition duration-200"
                >
                    Próxima
                </button>
            </div>
        </motion.div>
    );
};

export default InteresseTable;
