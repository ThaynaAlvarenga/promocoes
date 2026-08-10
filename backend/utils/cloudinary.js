import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import getDataUri from './datauri.js'; 

dotenv.config();

cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME,  
  api_key: process.env.API_KEY, 
  api_secret: process.env.API_SECRET 
});

const uploadToCloudinary = async (file) => {
  try {
    const dataUri = getDataUri(file);
    const result = await cloudinary.uploader.upload(dataUri.content, {
      folder: 'produtos',
      resource_type: 'image'
    });
    console.log('Imagem enviada para o Cloudinary:', result.secure_url); 
    return result.secure_url;
  } catch (error) {
    console.error('Erro ao enviar imagem para o Cloudinary:', error);
    throw new Error('Erro ao enviar imagem para o Cloudinary');
  }
};
export default uploadToCloudinary; 

