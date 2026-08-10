import { Produto } from "../models/produto.model.js";
import uploadToCloudinary from "../utils/cloudinary.js";

export const postProduto = async (req, res) => { 
    try {
        const { nome_produto, descricao, categorias, preco, precoPromocional, endereco, empresaId } = req.body;
        const usuarioId = req.id;
        const files = req.files; 

        if (!nome_produto || !descricao || !categorias || !preco || !precoPromocional || !endereco || !empresaId) {
            return res.status(400).json({
                message: "Todos os campos, incluindo o preço promocional, são necessários",
                success: false
            });
        }

        let imageUrls = [];
        if (files && files.length > 0) {
            imageUrls = await Promise.all(files.map(file => uploadToCloudinary(file)));
        }

        const produto = await Produto.create({
            nome_produto,
            descricao,
            categorias: categorias.split(","),
            preco: Number(preco),
            precoPromocional: Number(precoPromocional),
            endereco,
            empresa: empresaId,
            criadoPor: usuarioId,
            images: imageUrls
        });

        return res.status(201).json({
            message: "Produto criado com sucesso.",
            produto,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ message: "Falha ao criar um novo Produto." });
    }
};


export const getAllProdutos = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const category = req.query.category || ""; 
        const sort = req.query.sort || "";

        const query = {
            $or: [
                { nome_produto: { $regex: keyword, $options: "i" } },
                { descricao: { $regex: keyword, $options: "i" } }
            ]
        };

        if (category) {
            query.categorias = { $in: [category] };  
        }

        const sortOptions = {};
        if (sort === "Menor preço") {
            sortOptions.preco = 1; 
        } else if (sort === "Maior preço") {
            sortOptions.preco = -1; 
        } else {
            sortOptions.createdAt = -1; 
        }

        const produtos = await Produto.find(query)
            .populate("empresa")
            .sort(sortOptions); 

        if (!produtos.length) {
            return res.status(404).json({ message: "Produtos não foram encontrados!", success: false });
        }
        return res.status(200).json({ produtos, success: true });
    } catch (error) {
        return res.status(500).json({ message: "Falha ao procurar produtos", error: error.message });
    }
}


export const getProdutoById = async (req, res) => {
    try {
        const produtoId = req.params.id;
        const produto = await Produto.findById(produtoId)
            .populate('empresa')
            .populate('interesses'); 

        if (!produto) {
            return res.status(404).json({
                message: "Produto não encontrado.",
                success: false
            });
        }
        return res.status(200).json({ produto, success: true });
    } catch (error) {
        return res.status(400).json({ message: "Não encontrei o produto", success: false });
    }
};

export const getAdminProduto = async (req, res) => {
    try {
        const adminId = req.id; 
        console.log('Admin ID:', adminId); 

        const produtos = await Produto.find({ 
            criadoPor: adminId 
        }).populate('empresa', 'nome'); 

        console.log("Produtos encontrados:", produtos); 

        if (!produtos || produtos.length === 0) {
            console.log('Nenhum produto encontrado para o adminId:', adminId);
            return res.status(404).json({
                message: "Produto não foi encontrado", 
                success: false
            });
        }

        return res.status(200).json({
            produtos,
            success: true
        });
    } catch (error) {
        console.error('Erro ao buscar produtos:', error); 
        return res.status(500).json({
            message: "Erro interno do servidor", 
            success: false
        }); 
    }
};


export const deleteProduto = async (req, res) => { 
    try {
        const produtoId = req.params.id; 
        console.log(`Tentando deletar o produto com ID: ${produtoId}`);
        const produto = await Produto.findByIdAndDelete(produtoId);

        if (!produto) {
            console.log(`Produto com ID: ${produtoId} não encontrado`);
            return res.status(404).json({ message: "Produto não encontrado", success: false });
        }

        console.log(`Produto com ID: ${produtoId} deletado com sucesso`);
        return res.status(200).json({ message: "Produto deletado com sucesso", success: true });
    } catch (error) {
        console.log(`Erro ao deletar o produto: ${error}`);
        return res.status(400).json({ message: "Falha ao deletar o produto" });
    }
};

export const updateProduto = async (req, res) => {
    try {
        const { nome_produto, descricao, categorias, preco, precoPromocional, endereco, empresaId } = req.body;

        if (!nome_produto || !descricao || !categorias || !preco || !precoPromocional || !endereco || !empresaId) {
            return res.status(400).json({
                message: "Todos os campos, incluindo o preço promocional, são necessários",
                success: false
            });
        }

        const updates = { ...req.body, precoPromocional: Number(precoPromocional) };
        
        if (req.files && req.files.length > 0) {
            updates.images = await Promise.all(req.files.map(file => uploadToCloudinary(file)));
        }

        const produto = await Produto.findByIdAndUpdate(req.params.id, updates, { new: true });

        if (!produto) {
            return res.status(404).json({ message: "Produto não encontrado" });
        }

        res.status(200).json({ message: "Produto atualizado com sucesso!", produto, success: true }); 
    } catch (error) {
        console.error("Erro ao atualizar o produto:", error);
        res.status(500).json({ message: "Erro ao atualizar o produto. Por favor, tente novamente mais tarde." });
    }
};