import React, { useState } from 'react';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useDispatch } from 'react-redux';
import { setSelectedCategory, setSortBy } from '@/redux/produtoSlice';
import { FaTshirt, FaFlask, FaTag, FaShoePrints, FaMobileAlt, FaGift, FaCouch, FaWrench, FaClock, FaDollarSign, FaBolt, FaGem, FaHome } from "react-icons/fa";
import { MdFilterList, MdClear } from 'react-icons/md';

const filterData = [
    {
        filterType: "Categoria",
        array: [
            { label: "Acessórios", icon: <FaTag /> },
            { label: "Calçados", icon: <FaShoePrints /> },
            { label: "Cosméticos", icon: <FaFlask /> },
            { label: "Decoração", icon: <FaCouch /> },
            { label: "Eletrônicos", icon: <FaMobileAlt /> },
            { label: "Joias", icon: <FaGem /> },
            { label: "Produtos de beleza", icon: <FaGift /> },
            { label: "Roupas", icon: <FaTshirt /> },
            { label: "Serviços locais", icon: <FaWrench /> },
            { label: "Utilidades Domésticas", icon: <FaHome /> },
        ],
    },
    {
        filterType: "Ordenar por", 
        array: [
            { label: "Mais recentes", icon: <FaClock /> },
            { label: "Menor preço", icon: <FaBolt /> },
            { label: "Maior preço", icon: <FaDollarSign /> },
        ],
    },
];

const FilterCard = () => {
    const dispatch = useDispatch();
    
    const [selectedCategory, setSelectedCategoryState] = useState('');
    const [selectedSortBy, setSelectedSortByState] = useState('');
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleCategoryChange = (value) => {
        setSelectedCategoryState(value);
        dispatch(setSelectedCategory(value));
    };

    const handleSortByChange = (value) => {
        setSelectedSortByState(value);
        dispatch(setSortBy(value));
    };

    const handleClearFilters = () => {
        setSelectedCategoryState('');
        setSelectedSortByState('');
        dispatch(setSelectedCategory(''));
        dispatch(setSortBy(''));
    };

    const toggleDrawer = () => {
        setIsDrawerOpen(!isDrawerOpen);
    };

    return (
        <div>
            <button 
                onClick={toggleDrawer}
                className="flex items-center justify-center px-4 py-3 bg-[#0D5C63] text-white font-medium text-lg rounded-md shadow border-2 border-[#0D5C63] hover:bg-white hover:text-[#0D5C63] transition duration-300">
                <MdFilterList className="mr-2" />
                Filtrar e Ordenar
            </button>

            <div
                className={`fixed top-0 right-0 w-full sm:w-80 h-full bg-white shadow-lg transition-transform transform ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'} z-50`}
            >
                <div className="flex justify-between items-center p-6">
                    <h2 className="text-2xl font-semibold text-gray-800">Filtros</h2>
                    <button 
                        onClick={toggleDrawer}
                        className="text-gray-500 hover:text-gray-700 text-lg transition duration-300">
                        Fechar
                    </button>
                </div>

                <hr className="border-t-2 border-gray-200" />

                <div className="p-6 overflow-auto max-h-[80vh] scrollbar-none ">
                <RadioGroup value={selectedCategory} onValueChange={handleCategoryChange} className="space-y-6 mb-6">
                        <h3 className="text-lg font-medium text-gray-700">Categoria</h3>
                        {filterData[0].array.map((item, idx) => {
                            const itemId = `category-${idx}`;
                            return (
                                <div key={idx} className="flex items-center space-x-3 my-3">
                                    <RadioGroupItem 
                                        value={item.label}
                                        id={itemId}
                                        className="h-4 w-4 border-gray-300 checked:bg-indigo-600 checked:border-indigo-600 focus:ring-indigo-500 hover:ring-2 ring-offset-2 transition-colors duration-200 ease-in-out"
                                    />
                                    <Label htmlFor={itemId} className="text-gray-700 text-sm transition-colors duration-200 ease-in-out cursor-pointer">
                                        <span className="flex items-center">
                                            {item.icon}
                                            <span className="ml-2">{item.label}</span>
                                        </span>
                                    </Label>
                                </div>
                            );
                        })}
                    </RadioGroup>

                    <button 
                        onClick={handleClearFilters}
                        className="flex items-center justify-center w-full mt-6 py-3 text-gray-600 font-medium rounded-md border border-gray-300 hover:bg-gray-100 transition duration-300">
                        <MdClear className="mr-2" />
                        Limpar Filtros
                    </button>
                </div>
            </div>

            {isDrawerOpen && (
                <div 
                    className="fixed inset-0 bg-black opacity-50 z-40"
                    onClick={toggleDrawer}
                ></div>
            )}
        </div>
    );
};

export default FilterCard;

