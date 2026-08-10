import mongoose from "mongoose";
import { Interesse } from "../models/interesse.model.js";
import { Produto } from "../models/produto.model.js";
  

export const expressInterest = async (req, res) => {
    try {
        const userId = req.id; 
        const produtoId = req.params.id; 

        if (!produtoId) return res.status(400).json({ 
            message: "Id do Produto obrigatorio", success: false });

        // Verifica se o usuário já tem interesse no produto
        const existingInterest = await Interesse.findOne({ 
            produto: produtoId, interessado: userId });

        if (existingInterest) {
            return res.status(400).json({ 
                message: "Você já expressou interesse por este produto.", 
                success: false });
        }

        // Verificar se o produto existe
        const produto = await Produto.findById(produtoId);
        if (!produto) {
            return res.status(404).json({ message: "Produto não encontrado", success: false });
        }

        // Criar um novo interesse
        const newInteresse = await Interesse.create({
            produto: produtoId,
            interessado: userId
        });

        // Adiciona o interesse ao produto
        produto.interesses.push(newInteresse._id);
        await produto.save();

        return res.status(201).json({
            message: "Interesse registrado com sucesso.",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Falha ao registrar interesse no produto.',
            success: false
        });
    }
};

export const getInterestedProducts = async (req, res) => {
    try {
        const userId = req.id;
        const interesse = await Interesse.find({ interessado: userId })
            .sort({ createdAt: -1 })
            .populate({
                path: "produto",
                options: { sort: { createdAt: -1 } },
                populate: {
                    path: "empresa",
                    options: { sort: { createdAt: -1 } }
                }
            });

        if (!interesse || interesse.length === 0) {
            return res.status(200).json({
                message: "Nenhum produto de interesse encontrado",
                success: true,
                interesse: []  
            });
        }

        // Caso existam interesses
        return res.status(200).json({
            interesse,
            success: true
        });
    } catch (error) {
        return res.status(500).json({
            message: "Falha ao obter produtos de interesse",
            success: false
        });
    }
};

export const getInteressados = async (req, res) => {
    try {
        const produtoId = req.params.id;
        const produto = await Produto.findById(produtoId).populate({
            path: "interesses",
            options: { sort: { createdAt: -1 } },
            populate: {
                path: "interessado",
            }
        });

        if (!produto) {
            return res.status(404).json({
                message: "Produto não encontrado.",
                success: false
            });
        }

        return res.status(200).json({
            produto,
            success: true
        });

    } catch (error) {
        console.log(`Erro ao obter interessados: ${error.message}`);
        return res.status(500).json({
            message: "Falha ao obter interessados.",
            success: false
        });
    }
};

export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const interesseId = req.params.id;

        if (!status) {
            return res.status(400).json({
                message: "O status é obrigatório",
                success: false
            });
        }

        const interesse = await Interesse.findOne({ _id: interesseId});

        if (!interesse) {
            return res.status(404).json({
                message: "Interesse não encontrada.",
                success: false
            });
        }
      
        interesse.status = status.toLowerCase();
        await interesse.save();

        return res.status(200).json({
            message: "Status atualizado com sucesso",
            success: true
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Falha ao atualizar o status",
            success: false
        });
    }
};   