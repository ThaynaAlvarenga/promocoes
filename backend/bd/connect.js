import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Banco conectado com sucesso');
    } catch (error) {
        console.log('Falha na coneção do banco', error);
    }
}
export default connectDB; 