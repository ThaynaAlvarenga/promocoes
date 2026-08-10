import mongoose from "mongoose";

const empresaSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
        unique: true
    }, 
    descricao: {
        type: String, 
    },
    telefone: {
        type: Number
    },
    instagram: {
        type: String
    },
    endereco: {
        type: String
    },
    logo: {
        type: String
    }, 
    placeId: {  
        type: String
    },
    usuarioId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Usuario',
        required:true
    }
}, { timestamps: true });
export const Empresa = mongoose.model("Empresa", empresaSchema);