import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { RadioGroup } from '../ui/radio-group';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUsuario } from '@/redux/authSlice';
import Footer from '../shared/Footer';

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    senha: "",
    tipo_usuario: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const { loading, usuario } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post("http://localhost:8000/api/v1/usuario/login", input, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });
      if (res.data.success) {
        dispatch(setUsuario(res.data.usuario));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }
  }
  useEffect(() => {
    if (usuario?.tipo_usuario === 'comerciante') {
      navigate("/admin/empresas");
    } else if (usuario?.role === 'consumidor') {
      navigate("/");
    }
  }, [])

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">Login</h1>

          <form onSubmit={submitHandler} className="space-y-4">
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

            <div className="relative">
              <Label>Senha</Label>
              <Input
                type={showPassword ? "text" : "password"} 
                value={input.senha}
                name="senha"
                onChange={changeEventHandler}
                placeholder="digite sua senha"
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
            </div>

            {loading ? (
              <Button className="w-full my-4 bg-gray-500 text-white hover:bg-gray-600">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Por favor, aguarde!
              </Button>
            ) : (
              <Button type="submit" className="w-full my-4 bg-[#0D5C63] hover:bg-[#44A1A0] text-white">
                Login
              </Button>
            )}

            <p className="text-center text-sm text-gray-600">
              Esqueceu sua senha?{' '}
              <Link to="/esqueci-minha-senha" className="text-blue-500 hover:underline">Redefinir senha</Link>
            </p>

            <p className="text-center text-sm text-gray-600">
              Não tem uma conta?{' '}
              <Link to={"/signup"} className="text-blue-500 hover:underline">Inscrever-se</Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;
