import express from 'express';
import { uploadImage, uploadPdf, downloadPdf ,uploadImageMulter,uploadPdfMulter} from '../controllers/MegaController.js';
const router = express.Router();

router.post('/upload-image',uploadImageMulter.single('file'), uploadImage);
router.post('/upload-pdf', uploadPdfMulter.single('file'),   uploadPdf);
router.get('/download-pdf', downloadPdf);

export default router;