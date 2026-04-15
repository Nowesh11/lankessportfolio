import mongoose, { Schema } from 'mongoose';

const CertificateSchema = new Schema({
  title: { type: String, required: true },
  issuer: { type: String, default: '' },
  date: { type: String, default: '' },
  description: { type: String, default: '' },
  image: { type: String, default: '' },   // base64
  imageType: { type: String, default: 'image/jpeg' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);
