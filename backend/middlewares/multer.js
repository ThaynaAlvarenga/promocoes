import multer from 'multer';

const storage = multer.memoryStorage();

export const uploadUnico = multer({ storage }).single('file'); 
export const uploadMiddleware = multer({ storage }).array('images', 5);
