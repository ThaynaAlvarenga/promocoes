import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import axios from 'axios';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

const EsqueciSenha = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setModalMessage('Por favor, insira seu e-mail.');
      setShowModal(true);
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/v1/usuario/esqueci-minha-senha', { email });
      if (res.data.success) {
        setModalMessage('Enviamos um link de redefinição de senha para o seu e-mail. Verifique sua caixa de entrada (e a pasta de spam, se necessário) e clique no link para criar uma nova senha.');
        setShowModal(true);
      }
    } catch (error) {
      console.error(error);
      setModalMessage('Erro ao enviar o e-mail. Tente novamente.');
      setShowModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">Esqueci minha senha</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={handleInputChange}
                placeholder="Digite seu e-mail cadastrado"
                className="mt-1"
                required
              />
            </div>
            <Button type="submit" className="w-full my-4 bg-[#0D5C63] hover:bg-[#44A1A0] text-white" disabled={isLoading}>
              {isLoading ? 'Enviando...' : 'Enviar link de redefinição'}
            </Button>
            <p className="text-center text-sm text-gray-600">
              <a href="/login" className="text-[#0D5C63] hover:text-[#44A1A0]">Voltar ao login</a>
            </p>
          </form>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-500 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold text-center mb-4">Atenção</h2>
            <p className="text-center">{modalMessage}</p>
            <div className="mt-4 flex justify-center">
              <Button onClick={handleCloseModal} className="bg-[#0D5C63] text-white hover:bg-[#44A1A0]">
                Fechar
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default EsqueciSenha;
