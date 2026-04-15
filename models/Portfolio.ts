import mongoose, { Schema } from 'mongoose';

const PortfolioSchema = new Schema({
  name: { type: String, default: 'Lankesskumar A/L Selvakkumaran' },
  title: { type: String, default: 'Charge Man / Electrical Technician' },
  tagline: { type: String, default: 'Certified Electrical & Electronics Professional' },
  bio: { type: String, default: '' },
  email: { type: String, default: '13lankess@gmail.com' },
  phone: { type: String, default: '014-2502963' },
  location: { type: String, default: 'Batu Kawan, Simpang Ampat, Pulau Pinang' },
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  profileImage: { type: String, default: '' },
  profileImageType: { type: String, default: 'image/jpeg' },
  resumeFile: { type: String, default: '' },
  resumeFileName: { type: String, default: 'resume.pdf' },
  mbot: {
    certNo: { type: String, default: 'CT24110064' },
    icNo: { type: String, default: '970213075143' },
    field: { type: String, default: 'MALAYSIA ELECTRICAL & ELECTRONICS TECHNOLOGY (EE)' },
    issuedDate: { type: String, default: '13 NOVEMBER 2024' },
    expiryDate: { type: String, default: '12 NOVEMBER 2025' },
  },
  skills: { type: Array, default: [
    { category: 'Software & Tools', items: ['AutoCAD', 'Autodesk Inventor', 'Microsoft Office', 'PLC Ladder Diagram', 'BIB Tool Software'] },
    { category: 'Electrical Skills', items: ['3-Phase Wiring', 'Single-Phase Wiring', 'Instrumentation', 'Calibration', 'Transformer (33kV)'] },
    { category: 'Programming', items: ['C++', 'Omron PLC', 'PLC Programming'] },
    { category: 'Languages', items: ['English (Written & Spoken)', 'Malay (Written & Spoken)'] },
  ]},
  experience: { type: Array, default: [
    { company: 'Boston Scientific (JLL)', role: 'Charge Man A0', duration: 'March 2025 – Present', description: 'Carry out maintenance (instrumentation and electrical) and calibration job of instrumentation and electrical equipment. Troubleshoot, repair and maintenance of electrical installations. Service Air Handling Unit.' },
    { company: 'HP Batu Kawan – Subcontractor Facilities (JLL)', role: 'Charge Man A0', duration: 'January 2024 – March 2025', description: 'Maintenance, instrumentation, calibration, electrical, and plumbing activities including repair of pipe water taps.' },
    { company: 'IOI Electrical Facilities Department', role: 'Electrical Technician', duration: 'November 2021 – December 2023', description: 'Operate laminator, CNC, milling machines. Welding, fitting skills. Wiring 3-phase & single phase. Complied with ISO14001, ISO45001, ISO50001, ISO9001 and MS1480.' },
    { company: 'HP Manufacturing', role: 'Manufacturing Technician', duration: 'May 2021 – August 2021', description: 'Production support in Electrical Department.' },
    { company: 'Micron – Apprentice Program', role: 'BIB Test Equipment Technician', duration: 'March 2021', description: 'Burn in Board (BIB) testing. Differentiate BIB DRAM and NAND types using BIB tool software.' },
    { company: 'First Solar / Soolam Electrical', role: 'Practical Student', duration: 'July 2020 – November 2020', description: 'Installed RJ45, networking, electrical wiring for laminator. Serviced 33kV transformer. Electrical panel control.' },
    { company: 'SS Success Engineering Sdn Bhd', role: 'Electrical Technician', duration: 'March 2017 – November 2017', description: 'Worked at Telco towers (Digi, Maxis, Celcom). Troubleshoot 2G/3G/4G networks. Contractor at INTEL, Infineon, Osram, Sandisk. PLC programmer at Ibiden.' },
  ]},
  education: { type: Array, default: [
    { institution: 'Politeknik Tuanku Sultanah Bahiyah', degree: 'Diploma in Electrical Engineering', year: '2017 – 2020', cgpa: '2.51' },
    { institution: 'Kolej Komuniti Seberang Jaya', degree: 'Electrical Installation Certificate', year: '2015 – 2017', cgpa: '3.67' },
  ]},
  certifications: { type: Array, default: [
    { title: 'Industry 4.0: Transformation Towards Industry4WRD', issuer: 'Penang Skill Development Center', date: 'November 2019' },
    { title: 'Modul 4: Pemasangan Industri', issuer: 'Kolej Komuniti Seberang Jaya', date: 'March 2017' },
    { title: 'Modul 3: Pemasangan & Kawalan Motor Elektrik', issuer: 'Kolej Komuniti Seberang Jaya', date: 'November 2016' },
    { title: 'Modul 2: Pemasangan Elektrik Tiga Fasa', issuer: 'Kolej Komuniti Seberang Jaya', date: 'July 2016' },
    { title: 'Modul 1: Pemasangan Elektrik Fasa Tunggal', issuer: 'Kolej Komuniti Seberang Jaya', date: 'March 2016' },
  ]},
  stats: { type: Array, default: [
    { label: 'Years Experience', value: '8+' },
    { label: 'Companies', value: '7+' },
    { label: 'Certifications', value: '6+' },
    { label: 'Specialization', value: 'EE' },
  ]},
}, { timestamps: true });

export default mongoose.models.Portfolio || mongoose.model('Portfolio', PortfolioSchema);
