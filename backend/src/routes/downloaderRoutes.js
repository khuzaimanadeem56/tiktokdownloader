import express from 'express'
import { downloadVideo, proxyMedia } from '../controllers/downloaderController.js'

const router = express.Router()

router.post('/download', downloadVideo)
router.get('/proxy-media', proxyMedia)

export default router
