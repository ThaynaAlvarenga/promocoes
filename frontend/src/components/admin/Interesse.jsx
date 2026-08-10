import axios from 'axios';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../shared/Navbar';
import { setAllInteressados } from '@/redux/interesseSlice';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import InteresseTable from './InteressesTable';
import Footer from '../shared/Footer';

const Interesse = () => { 
    const params = useParams();
    const dispatch = useDispatch();
    const { interessados } = useSelector(store => store.interesse);

    useEffect(() => {
        const fetchAllInteresses = async () => {
            try {
                axios.defaults.withCredentials = true;
                const res = await axios.get(`http://localhost:8000/api/v1/interesse/${params.id}/aplicar`);
                dispatch(setAllInteressados(res.data.produto));
            } catch (error) {
                console.error(error);
            }
        };
        fetchAllInteresses();
    }, []);

    return (
        <>
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <div className="container mx-auto p-6 bg-white shadow-lg rounded-lg mt-8">
                    <h1 className="text-3xl font-semibold text-gray-800 mb-6">
                        Interessados ({interessados?.interesses?.length})
                    </h1>
                    <div className="bg-white shadow-md rounded-lg overflow-hidden">
                        <InteresseTable />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Interesse;
