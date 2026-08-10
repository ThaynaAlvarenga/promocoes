import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import axios from 'axios';
import { toast } from 'sonner';
import Footer from '../shared/Footer';
import Navbar from '../shared/Navbar';
import { Eye, EyeOff } from 'lucide-react';

const RedefinirSenha = () => {
    const { token } = useParams();
    const navigate = useNavigate(); 
    const [senha, setSenha] = useState('');
    const [confirmSenha, setConfirmSenha] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (senha !== confirmSenha) {
            toast.error('As senhas não coincidem.');
            return;
        }

        try {
            const res = await axios.post(`http://localhost:8000/api/v1/usuario/reset-senha`, { token, novaSenha: senha });
            if (res.data.success) {
                toast.success('Senha redefinida com sucesso!');
                
                setTimeout(() => {
                    navigate('/login');
                }, 2000); 
            }
        } catch (error) {
            console.error(error);
            toast.error('Erro ao redefinir a senha.');
        }
    };

    return (
        <>
            <Navbar />
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
                    <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">Redefinir senha</h1>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <Label>Nova Senha</Label>
                            <Input
                                type={showPassword ? "text" : "password"}
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                placeholder="Digite a nova senha"
                                className="mt-1 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)} 
                                className="mt-3 absolute right-2 top-1/2 transform -translate-y-1/2" 
                            >
                                {showPassword ? <EyeOff className=" h-5 w-5 text-gray-500" /> : <Eye className="h-5 w-5 text-gray-500" />}
                            </button>
                        </div>
                        <div className="relative">
                            <Label>Confirme a Senha</Label>
                            <Input
                                type={showPassword ? "text" : "password"}
                                value={confirmSenha}
                                onChange={(e) => setConfirmSenha(e.target.value)}
                                placeholder="Confirme a nova senha"
                                className="mt-1 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)} 
                                className="mt-3 absolute right-2 top-1/2 transform -translate-y-1/2" 
                            >
                                {showPassword ? <EyeOff className=" h-5 w-5 text-gray-500" /> : <Eye className="h-5 w-5 text-gray-500" />}
                            </button>
                        </div>
                        <Button type="submit" className="w-full my-4 bg-[#0D5C63] hover:bg-[#44A1A0] text-white">
                            Redefinir senha
                        </Button>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default RedefinirSenha;
