import mongoose from 'mongoose'

const downloadHistorySchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    thumbnail: {
      type: String,
      trim: true,
    },
    videoUrl: {
      type: String,
      trim: true,
    },
    audioUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
)

const DownloadHistory = mongoose.model('DownloadHistory', downloadHistorySchema)
export default DownloadHistory
