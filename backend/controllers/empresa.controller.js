import { Empresa } from "../models/empresa.model.js";
import uploadToCloudinary from "../utils/cloudinary.js";
import mongoose from "mongoose"; 


export const registerEmpresa = async (req, res) => {
    try {
        const { nomeEmpresa } = req.body; 
        if (!nomeEmpresa) {
            return res.status(400).json({
                message: "O nome da empresa é obrigatório.",
                success: false
            });
        }

        let empresa = await Empresa.findOne({ nome: nomeEmpresa });
        if (empresa) {
            return res.status(400).json({
                message: "Você não pode adicionar a mesma empresa.",
                success: false
            });
        }

        // Buscar o placeId da empresa
        const placeId = await buscarPlaceId(nomeEmpresa);

        // Criar a nova empresa com o placeId
        empresa = await Empresa.create({
            nome: nomeEmpresa,
            usuarioId: req.id,
            placeId  
        });

        return res.status(201).json({
            message: "Empresa cadastrada com sucesso.",
            empresa,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error });
    }
}; 

export const getEmpresa = async (req, res) => {
    try {
        const usuarioId = req.id;
        const empresas = await Empresa.find({ usuarioId });
        if (!empresas) {
            return res.status(404).json({
                message: "Empresa não encontrada",
                success: false
            });
        }
        return res.status(200).json({ 
            empresas, 
            sucess: true 
        });
    } catch (error) {
        console.log(error);
    }
}

export const getEmpresaById = async (req, res) => {
    try {
        const empresaId = req.params.id;
        const empresa = await Empresa.findById(empresaId);
        if (!empresa) return res.status(404).json({
            message: "Empresa não encontrada!", success: false
        });
        return res.status(200).json({
            empresa,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const updateEmpresa = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, descricao, telefone, instagram, endereco } = req.body;

        let updateData = { nome, descricao, telefone, instagram, endereco };

        // Se o nome da empresa for atualizado, buscar o novo placeId
        if (nome) {
            const placeId = await buscarPlaceId(nome);
            updateData.placeId = placeId;  // Atualiza o placeId
        }

        if (req.file) {
            const file = req.file;
            const uploadResult = await uploadToCloudinary(file);
            updateData.logo = uploadResult;
        }

        const updatedEmpresa = await Empresa.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedEmpresa) {
            return res.status(404).json({
                success: false, message: 'Empresa não encontrada'
            });
        }

        res.status(200).json({
            success: true, message: 'Empresa atualizada com sucesso',
            data: updatedEmpresa
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Erro no servidor' });
    }
};

export const deleteEmpresa = async (req, res) => {
    try {
        const empresaId = req.params.id;

        if (!empresaId) {
            return res.status(400).json({ 
                message: "ID da empresa não fornecido", success: false });
        }

        if (!mongoose.isValidObjectId(empresaId)) {
            return res.status(400).json({ 
                message: "ID da empresa inválido", success: false });
        }

        const empresa = await Empresa.findById(empresaId);
        if (!empresa) {
            return res.status(404).json({ 
                message: "Empresa não encontrada!", success: false });
        }

        await Empresa.findByIdAndDelete(empresaId);

        return res.status(200).json({ 
            message: "Empresa excluída com sucesso", success: true });
    } catch (error) {
        console.error(error);   
        return res.status(500).json({ 
            message: "Erro de servidor.", success: false });
    }
};

const buscarPlaceId = async (nomeEmpresa) => {
    try {
        const res = await axios.get('https://maps.googleapis.com/maps/api/place/findplacefromtext/json', {
            params: {
                input: nomeEmpresa,
                inputtype: 'textquery',
                fields: 'place_id',
                key: AIzaSyAAaPvAa2yIcYh_-TH1rq0AYgHyoGRypZE // Use sua chave de API
            }
        });

        if (res.data.candidates.length > 0) {
            return res.data.candidates[0].place_id;  // Retorna o place_id
        } else {
            console.log('Nenhum place_id encontrado para a empresa.');
            return null;
        }
    } catch (error) {
        console.error('Erro ao buscar o place_id:', error);
        return null;
    }
};
