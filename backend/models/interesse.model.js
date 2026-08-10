import mongoose from "mongoose";

const interesseSchema = new mongoose.Schema({
    produto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Produto',
        required: true 
    },  
    interessado: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true 
    }, 
    status: {
        type: String,
        enum: ['pendente', 'com estoque', 'sem estoque'],
        default: 'pendente'
    } 
}, { timestamps: true });
export const Interesse = mongoose.model("Interesse", interesseSchema);
