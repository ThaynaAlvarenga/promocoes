import { Usuario } from "../models/usuario.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import uploadToCloudinary from "../utils/cloudinary.js";
import nodemailer from 'nodemailer';


export const register = async (req, res) => {
  try {
    const { nome_completo, email, telefone, senha, tipo_usuario } = req.body;

    if (!nome_completo || !email || !telefone || !senha || !tipo_usuario) {
      return res.status(400).json({
        message: "Todos os campos são obrigatórios",
        success: false
      });
    };

    const file = req.file;
    let fotoPerfil = '';

    if (file) {
      const cloudResponse = await uploadToCloudinary(file);
      fotoPerfil = cloudResponse;
    }

    const usuario = await Usuario.findOne({ email });
    if (usuario) {
      return res.status(400).json({
        message: "Já existe um usuário com este e-mail",
        success: false
      });
    }

    const hashedSenha = await bcrypt.hash(senha, 10);

    await Usuario.create({
      nome_completo,
      email,
      telefone,
      senha: hashedSenha,
      tipo_usuario,
      perfil: {
        fotoPerfil
      }
    });

    return res.status(201).json({
      message: "Conta criada com sucesso.",
      success: true
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Erro ao criar conta.",
      success: false
    });
  }
};


export const login = async (req, res) => {
  try {
    const { email, senha, tipo_usuario } = req.body;

    if (!email || !senha || !tipo_usuario) return res.status(400).json({
      message: "Todos os campos são necessários", success: false
    });

    let usuario = await Usuario.findOne({ email });

    if (!usuario) return res.status(401).json({
      message: "Senha ou email incorretos"
    });

    const isSenhaMatch = await bcrypt.compare(senha, usuario.senha);

    if (!isSenhaMatch) return res.status(401).json({
      message: "Senha ou email incorretos"
    });

    if (tipo_usuario !== usuario.tipo_usuario) {
      return res.status(400).json({ message: "A conta não existe" })
    }
    const tokenData = {
      usuarioId: usuario._id,
    }
    const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

    usuario = {
      _id: usuario._id,
      nome_completo: usuario.nome_completo,
      email: usuario.email,
      telefone: usuario.telefone,
      tipo_usuario: usuario.tipo_usuario,
      perfil: usuario.perfil
    }
    return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'strict' }).json({
      message: `Bem vindo(a) de volta ${usuario.nome_completo}`,
      usuario,
      success: true
    });
  } catch (error) {
    console.log(error);
  }
}


export const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Desconectado com sucesso",
      success: true
    })
  } catch (error) {
    console.log(error);
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { nome_completo, email, telefone, bio } = req.body;

    // Verifique se todos os campos obrigatórios estão presentes
    if (!nome_completo || !email || !telefone || !bio) {
      return res.status(400).json({
        message: "Todos os campos são necessários",
        success: false
      });
    }

    const usuarioId = req.id;
    if (!usuarioId) {
      return res.status(401).json({
        message: "Usuário não autenticado",
        success: false
      });
    }

    // usuário no banco de dados
    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      return res.status(404).json({
        message: "Usuário não encontrado",
        success: false
      });
    }

    usuario.nome_completo = nome_completo;
    usuario.email = email;
    usuario.telefone = telefone;
    usuario.perfil.bio = bio;

    if (req.file) { // Se uma imagem foi enviada
      // Envia a imagem para o Cloudinary e obtém a URL
      const cloudinaryResponse = await uploadToCloudinary(req.file);
      usuario.perfil.fotoPerfil = cloudinaryResponse; 
    }

    await usuario.save();

    return res.status(200).json({
      message: "Perfil atualizado com sucesso.",
      usuario: {
        _id: usuario._id,
        nome_completo: usuario.nome_completo,
        email: usuario.email,
        telefone: usuario.telefone,
        perfil: {
          bio: usuario.perfil.bio,
          fotoPerfil: usuario.perfil.fotoPerfil
        }
      },
      success: true
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erro de servidor.",
      success: false
    });
  }
};


export const adicionarFavorito = async (req, res) => {
  const { userId, produtoId } = req.body;
  try {
    await Usuario.findByIdAndUpdate(userId, { $addToSet: { favoritos: produtoId } });
    res.status(200).json({ message: 'Produto adicionado aos favoritos' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao adicionar aos favoritos' });
  }
};

export const listarFavoritos = async (req, res) => {
  const { userId } = req.params; 
  const keyword = req.query.keyword || ""; 
  const category = req.query.category || ""; 
  console.log('ID do usuário recebido:', userId); 
  try {
    const usuario = await Usuario.findById(userId).populate({
      path: 'favoritos',
      populate: { path: 'empresa' }
    });

    if (!usuario) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    let produtosFavoritos = usuario.favoritos;

    if (keyword) {
      produtosFavoritos = produtosFavoritos.filter(produto =>
        produto.nome_produto.toLowerCase().includes(keyword.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(keyword.toLowerCase())
      );
    }
   
    if (category) {
      produtosFavoritos = produtosFavoritos.filter(produto =>
        produto.categorias.includes(category) 
      );
    }

    res.status(200).json(produtosFavoritos);
  } catch (error) {
    console.error('Erro ao listar favoritos:', error); 
    res.status(500).json({ message: 'Erro ao listar os favoritos' });
  }
};

export const removerFavorito = async (req, res) => {
  const { userId, produtoId } = req.body;
  try {
    await Usuario.findByIdAndUpdate(userId, { $pull: { favoritos: produtoId } });
    res.status(200).json({ message: 'Produto removido dos favoritos' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao remover dos favoritos' });
  }
};


export const solicitarResetSenha = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email é obrigatório", success: false });
    }

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado", success: false });
    }

    // Gera um token 
    const resetToken = jwt.sign({ userId: usuario._id }, process.env.SECRET_KEY, { expiresIn: '1h' });

    // Envia o token para o e-mail 
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const resetLink = `http://localhost:5173/reset-senha/${resetToken}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: usuario.email,
      subject: "Solicitação de Reset de Senha - Promoções Avaré",
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; color: #333; padding: 20px;">
            <h2 style="color: #0D5C63;">Solicitação de Redefinição de Senha - Promoções</h2>
            <p>Olá,</p>
            <p>Recebemos uma solicitação para redefinir a senha da sua conta na plataforma <strong>Promoções</strong>. Para continuar, clique no botão abaixo:</p>
            <p style="text-align: left; ">
              <a href="${resetLink}" style="background-color: #0D5C63; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-size: 16px;">Redefinir Senha</a>
            </p>
            <p>Se você não solicitou essa redefinição, por favor, ignore este e-mail.</p>
            <p style="font-size: 12px; color: #888;">Este link de redefinição de senha expirará em 24 horas.</p>
            <p>Atenciosamente,<br>A equipe Promoções Avaré</p>
          </body>
        </html>
      `,
    });

    return res.status(200).json({ message: "Instruções para resetar sua senha foram enviadas para o seu e-mail.", success: true });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao solicitar reset de senha", success: false });
  }
};


export const resetarSenha = async (req, res) => {
  try {
    const { token, novaSenha } = req.body;

    if (!token || !novaSenha) {
      return res.status(400).json({ message: "Token e nova senha são obrigatórios", success: false });
    }

    // Verifica o token 
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const usuario = await Usuario.findById(decoded.userId);
    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado", success: false });
    }

    // Criptografar a nova senha
    const hashedSenha = await bcrypt.hash(novaSenha, 10);

    // Atualizar a senha 
    usuario.senha = hashedSenha;
    await usuario.save();

    return res.status(200).json({ message: "Senha redefinida com sucesso", success: true });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao redefinir a senha", success: false });
  }
};