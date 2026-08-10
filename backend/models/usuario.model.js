import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    nome_completo: {
        type: String,
        required: true, 
    },
    email: {
        type: String,
        required: true, 
        unique: true
    },
    telefone: {
        type: Number,
        required: true
    },
    senha: {
        type: String,
        required: true
    },
    tipo_usuario: {
        type: String,
        enum: ['consumidor', 'comerciante'],
        required: true
    },
    perfil: {
        bio: { type: String },
        empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' }, 
        fotoPerfil: {
            type: String,
            default: ""
        }, 
    },
    favoritos: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Produto' 
    }],
    resetToken: {
        type: String,
        default: null,
      },
      resetTokenExpire: {
        type: Date,
        default: null,
      },

}, { timestamps: true });
export const Usuario = mongoose.model("Usuario", usuarioSchema);