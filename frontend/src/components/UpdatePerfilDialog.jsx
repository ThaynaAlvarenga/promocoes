import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter, 
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setUsuario, setLoading } from "@/redux/authSlice";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

export function UpdatePerfilDialog({ open, setOpen }) {
    const { usuario, loading } = useSelector(store => store.auth);

    const [input, setInput] = useState({
        nome_completo: usuario?.nome_completo || "",
        email: usuario?.email || "",
        telefone: usuario?.telefone || "",
        bio: usuario?.perfil?.bio || "",
        imagem: usuario?.perfil?.fotoPerfil || "", 
    }); 

    const [file, setFile] = useState(null); 

    const dispatch = useDispatch();

    const changeHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const imageChangeHandler = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);

        const reader = new FileReader();
        reader.onload = () => {
            setInput({ ...input, imagem: reader.result });
        };
        reader.readAsDataURL(selectedFile);
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("nome_completo", input.nome_completo);
        formData.append("email", input.email);
        formData.append("telefone", input.telefone);
        formData.append("bio", input.bio);
        if (file) {
            formData.append("file", file); 
        }

        try {
            axios.defaults.withCredentials = true;
            dispatch(setLoading(true));
            const res = await axios.post("http://localhost:8000/api/v1/usuario/perfil/update", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            if (res.data.success) {
                dispatch(setUsuario(res.data.usuario));
                toast.success(res.data.message);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error("Erro ao atualizar perfil");
            console.log(error);
        } finally {
            dispatch(setLoading(false));
        }
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen} className="p-4">
            <DialogContent className="sm:max-w-lg mx-auto bg-white rounded-lg shadow-lg p-6">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-semibold text-gray-900">Atualizar Perfil</DialogTitle>
                </DialogHeader>
                <form onSubmit={submitHandler} className="space-y-6">
                    {/* Imagem do usuário */}
                    <div className="flex justify-center">
                        {input.imagem && (
                            <img 
                                src={input.imagem}
                                alt="Foto de perfil do usuário"
                                className="w-24 h-24 rounded-full shadow-md"
                            />
                        )}
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col">
                            <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nome Completo</Label>
                            <Input
                                id="name"
                                value={input.nome_completo}
                                name="nome_completo"
                                onChange={changeHandler}
                                placeholder="Digite seu nome completo"
                                className="mt-1 p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email</Label>
                            <Input
                                id="email"
                                value={input.email}
                                name="email"
                                onChange={changeHandler}
                                placeholder="Digite seu email"
                                className="mt-1 p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <Label htmlFor="number" className="text-sm font-medium text-gray-700">Telefone</Label>
                            <Input
                                id="number"
                                value={input.telefone}
                                name="telefone"
                                onChange={changeHandler}
                                placeholder="Digite seu telefone"
                                className="mt-1 p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <Label htmlFor="bio" className="text-sm font-medium text-gray-700">Bio</Label>
                            <Input
                                id="bio"
                                value={input.bio}
                                name="bio"
                                onChange={changeHandler}
                                placeholder="Fale um pouco sobre você"
                                className="mt-1 p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex flex-col">
                            <Label htmlFor="fotoPerfil" className="text-sm font-medium text-gray-700">Atualizar Foto de Perfil</Label>
                            <Input
                                id="fotoPerfil"
                                type="file"
                                accept="image/*"
                                onChange={imageChangeHandler}
                                className="mt-1 p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <DialogFooter className="mt-4 flex justify-end space-x-2">
                        <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                            Cancelar
                        </Button>
                        {loading ? (
                            <Button className="flex items-center space-x-2" disabled>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                <span>Atualizando...</span>
                            </Button>
                        ) : (
                            <Button type="submit" className="bg-[#0D5C63] text-white hover:bg-[#44A1A0]">
                                Atualizar
                            </Button>
                        )}
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
