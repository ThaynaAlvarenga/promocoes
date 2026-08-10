import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import EsqueciSenha from './components/auth/EsqueciSenha'
import RedefinirSenha from './components/auth/RedefinirSenha'
import Home from './components/Home'
import Produtos from './components/Produtos'
import Navegar from './components/Navegar'
import Perfil from './components/Perfil' 
import ProdutoDescricao from './components/ProdutoDescicao'
import Empresas from './components/Empresas'
import EmpresaCreate from './components/EmpresaCreate'
import EmpresaSetup from './components/EmpresaSetup'
import AdminProdutos from './components/AdminProdutos'
import ProdutosCreate from './components/admin/ProdutosCreate'
import Interesse from './components/admin/Interesse'
import ProtectedRoute from './components/admin/ProtectedRoute'
import EditarProduto from './components/admin/EditarProduto'
import Contato from './components/Contato'

const appRouter = createBrowserRouter([ 
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/signup',
    element:<Signup/>
  },
  {
    path:'/esqueci-minha-senha',
    element:<EsqueciSenha/>
  },
  {
    path:'/reset-senha/:token',
    element:<RedefinirSenha/>
  },
  {
    path:'/produtos',
    element:<Produtos/>
  },
  {
    path:'/descricao/:id',
    element:<ProdutoDescricao/>
  },
  {
    path:'/navegar',
    element:<Navegar/>
  },
  {
    path:'/perfil',
    element:<Perfil/>
  },
  {
    path:'/contato',
    element:<Contato/>
  },
  // Rota do painel de administração iniciada
  {
    path:'/admin/empresas',
    element:<ProtectedRoute><Empresas/></ProtectedRoute>
  },
  {
    path:'/admin/empresas/create',
    element:<ProtectedRoute><EmpresaCreate/></ProtectedRoute>
  },
  {
    path:'/admin/empresas/:id',
    element:<ProtectedRoute><EmpresaSetup/></ProtectedRoute>
  },
  {
    path:'/admin/produtos',
    element:<ProtectedRoute><AdminProdutos/></ProtectedRoute>
  },
  {
    path:'/admin/produtos/create',
    element:<ProtectedRoute><ProdutosCreate/></ProtectedRoute>
  },
  {
    path:'/admin/produtos/:id/interesse',
    element:<ProtectedRoute><Interesse/></ProtectedRoute>
  },
  {
    path: "/admin/produtos/:id/editar", 
    element: <ProtectedRoute><EditarProduto/></ProtectedRoute>
  },
])

function App() {

  return (
    <>
      <RouterProvider router={appRouter}/>
    </>
  )
}

export default App
