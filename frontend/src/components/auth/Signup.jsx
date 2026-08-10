import React, { useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { RadioGroup } from '../ui/radio-group';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from '@/redux/authSlice';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Footer from '../shared/Footer';

const Signup = () => {
  const [input, setInput] = useState({
    nome_completo: "",
    email: "",
    telefone: "",
    senha: "",
    tipo_usuario: "",
    file: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const { loading } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nome_completo", input.nome_completo);
    formData.append("email", input.email);
    formData.append("telefone", input.telefone);
    formData.append("senha", input.senha);
    formData.append("tipo_usuario", input.tipo_usuario);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post("http://localhost:8000/api/v1/usuario/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-8 mt-10 mb-10">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Inscrever-se</h1>

          <form onSubmit={submitHandler} className="space-y-6">
            <div>
              <Label>Nome completo</Label>
              <Input
                type="text"
                value={input.nome_completo}
                name="nome_completo"
                onChange={changeEventHandler}
                placeholder="Digite seu nome"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={input.email}
                name="email"
                onChange={changeEventHandler}
                placeholder="email@gmail.com"
                className="mt-1"
              />
            </div>

            <div>
              <Label>Telefone</Label>
              <Input
                type="text"
                value={input.telefone}
                name="telefone"
                onChange={changeEventHandler}
                placeholder="14 99999-9999"
                className="mt-1"
              />
            </div>

            <div className="relative">
              <Label>Senha</Label>
              <Input
                type={showPassword ? "text" : "password"} 
                value={input.senha}
                name="senha"
                onChange={changeEventHandler}
                placeholder="Digite sua senha"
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

            <div className="my-4">
              <Label>Tipo de Usuário</Label>
              <RadioGroup className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Input
                    type="radio"
                    name="tipo_usuario"
                    value="consumidor"
                    checked={input.tipo_usuario === 'consumidor'}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="consumidor">Consumidor</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Input
                    type="radio"
                    name="tipo_usuario"
                    value="comerciante"
                    checked={input.tipo_usuario === 'comerciante'}
                    onChange={changeEventHandler}
                    className="cursor-pointer"
                  />
                  <Label htmlFor="comerciante">Comerciante</Label>
                </div>
              </RadioGroup>

              <div className="my-4">
                <Label>Foto de Perfil</Label>
                <Input
                  accept="image/*"
                  type="file"
                  onChange={changeFileHandler}
                  className="cursor-pointer"
                />
              </div>
            </div>

            {loading ? (
              <Button className="w-full my-4 bg-gray-500 text-white hover:bg-gray-600">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Por favor, aguarde!
              </Button>
            ) : (
              <Button type="submit" className="w-full my-4 bg-[#0D5C63] hover:bg-[#44A1A0] text-white">
                Inscrever-se
              </Button>
            )}

            <p className="text-center text-sm text-gray-600">
              Já tem uma conta?{' '}
              <Link to={"/login"} className="text-blue-500 hover:underline">Login</Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Signup;
