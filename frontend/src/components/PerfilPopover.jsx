import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Avatar } from "./ui/avatar"
import { AvatarImage } from "@radix-ui/react-avatar"
import { LogOut, User2 } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { toast } from "sonner"
import { useDispatch, useSelector } from "react-redux"
import { setUsuario } from "@/redux/authSlice"

export function PerfilPopover() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { usuario } = useSelector(store => store.auth);
    const logoutHandler = async () => {
        try {
            const res = await axios.get("http://localhost:8000/api/v1/usuario/logout", { withCredentials: true });
            
            if (res.data.success) {
                dispatch(setUsuario(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                    <AvatarImage src={usuario?.perfil?.fotoPerfil} alt="@shadcn" />
                </Avatar>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className=" flex  gap-2 space-y-2">
                        <Avatar className="cursor-pointer">
                            <AvatarImage src={usuario?.perfil?.fotoPerfil} alt="@shadcn" />
                        </Avatar>
                        <div>
                            <h4 className="font-medium leading-none">{usuario?.nome_completo}</h4>
                            {
                                (usuario && usuario?.tipo_usuario === 'consumidor') && (
                                    <p className="text-sm text-muted-foreground">
                                       {usuario?.perfil.bio}
                                    </p>
                                )
                            }
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 text-gray-600">
                        {
                            (usuario && usuario?.tipo_usuario === 'consumidor') && (
                                <Link to="/perfil" className="flex w-fit items-center gap-2 cursor-pointer">
                                    <User2 />
                                    <p>Ver perfil</p>
                                </Link>
                            )
                        }

                        <div onClick={logoutHandler} className=" flex w-fit items-center gap-2 cursor-pointer">
                            <LogOut />
                            <p>Sair</p>
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}
