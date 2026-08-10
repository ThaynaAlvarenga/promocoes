import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const AvaliacoesGoogle = ({ nomeEmpresa }) => {
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const buscarPlaceId = async (nomeEmpresa) => {
    try {
      const res = await axios.get('https://maps.googleapis.com/maps/api/place/findplacefromtext/json', {
        params: {
          input: nomeEmpresa,
          inputtype: 'textquery',
          fields: 'place_id',
          key: AIzaSyAAaPvAa2yIcYh_-TH1rq0AYgHyoGRypZE,  
        },
      });
      console.log('API Key:', AIzaSyAAaPvAa2yIcYh_-TH1rq0AYgHyoGRypZE);


      if (res.data.candidates && res.data.candidates.length > 0) {
        return res.data.candidates[0].place_id;
      } else {
        console.log('Nenhum place_id encontrado para a empresa.');
        return null;
      }
    } catch (error) {
      console.error('Erro ao buscar o place_id:', error);
      return null;
    }
  };

  const buscarAvaliacoes = async (placeId) => {
    try {
      const res = await axios.get('https://maps.googleapis.com/maps/api/place/details/json', {
        params: {
          place_id: placeId,
          fields: 'reviews',
          key: AIzaSyAAaPvAa2yIcYh_-TH1rq0AYgHyoGRypZE,          
        },
      });

      if (res.data.result && res.data.result.reviews) {
        setAvaliacoes(res.data.result.reviews);
      } else {
        console.log('Nenhuma avaliação disponível.');
      }
    } catch (error) {
      console.error('Erro ao buscar as avaliações:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchAvaliacoes = async () => {
      const placeIdObtido = await buscarPlaceId(nomeEmpresa);
      if (placeIdObtido) {
        await buscarAvaliacoes(placeIdObtido);
      }
    };

    fetchAvaliacoes();
  }, [nomeEmpresa]);

  return (
    <motion.div
      className="max-w-7xl mx-auto my-10 p-4 lg:p-6 bg-white rounded-lg shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="avaliacoes mt-6">
        <h2 className="text-2xl font-bold text-gray-800">Avaliações do Google</h2>
        {loading ? (
          <p className="text-gray-500">Carregando avaliações...</p>
        ) : avaliacoes.length > 0 ? (
          avaliacoes.map((avaliacao) => (
            <div key={`${avaliacao.author_name}-${avaliacao.time}`} className="avaliacao border p-4 rounded-lg mb-4">
              <div className="flex items-center">
                {[...Array(avaliacao.rating || 0)].map((_, index) => (
                  <span key={index} className="text-yellow-500">★</span>
                ))}
                <span className="ml-2 text-sm text-gray-500">{new Date(avaliacao.time * 1000).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-700">{avaliacao.text}</p>
              <p className="text-gray-500">Autor: {avaliacao.author_name}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">Nenhuma avaliação disponível.</p>
        )}
      </div>
    </motion.div>
  );
};

export default AvaliacoesGoogle;
