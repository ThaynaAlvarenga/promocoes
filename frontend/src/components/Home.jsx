import React, { useEffect } from 'react';
import Navbar from './shared/Navbar';
import HeroSection from './HeroSection';
import RecentesProdutos from './RecentesProdutos';
import Footer from './shared/Footer';
import useGetAllProdutos from '@/hooks/useGetAllProdutos';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

const Home = () => {
  useGetAllProdutos();
  const { usuario } = useSelector(store => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (usuario?.tipo_usuario === 'comerciante') {
      navigate("/admin/empresas");
    }
  }, [usuario, navigate]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        <div className='mb-56'>
        <HeroSection />
        </div>
        <section className="my-10 md:my-20">
          <div className='mb-50'>
          <RecentesProdutos />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
