import mongoose from "mongoose";

const produtoSchema = new mongoose.Schema({
    nome_produto: {
        type: String,
        required: true 
    },
    descricao: {
        type: String,
        required: true
    },
    categorias: {
        type: [String],
    },
    preco: {
        type: Number,
        required: true 
    },
    precoPromocional: {  
        type: Number,
        required: true  
    },
    endereco: {
        type: String,
        required: true
    },
    empresa: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Empresa',
        required: true
    },
    criadoPor: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    interesses: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Interesse'
        }
    ],  
    images: [ 
        {
            type: String
        }
    ]
}, { timestamps: true });
export const Produto = mongoose.model("Produto", produtoSchema);
