import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';
import { analyzeComplaint } from './services/ai.js';
import { generateBlockchainHash } from './services/blockchain.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Generate unique reference number
function generateReferenceNo() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `OMB-${timestamp}-${random}`;
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Ombudsman Portal API is running' });
});

// Submit new complaint
app.post('/api/complaints', async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      ministry,
      officialName,
      submitterName,
      email,
      phone,
      location,
      gpsLat,
      gpsLng
    } = req.body;

    // Validate required fields
    if (!title || !description || !category || !ministry) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['title', 'description', 'category', 'ministry']
      });
    }

    // Generate unique reference number
    const referenceNo = generateReferenceNo();

    // AI Analysis
    const aiAnalysis = analyzeComplaint(description);

    // Create complaint object for hashing
    const complaintData = {
      referenceNo,
      title,
      description,
      ministry
    };

    // Generate blockchain hash
    const blockchainHash = generateBlockchainHash(complaintData);

    // Create complaint in database
    const complaint = await prisma.complaint.create({
      data: {
        id: uuidv4(),
        referenceNo,
        title,
        description,
        category,
        ministry,
        officialName,
        submitterName,
        email,
        phone,
        location,
        gpsLat: gpsLat ? parseFloat(gpsLat) : null,
        gpsLng: gpsLng ? parseFloat(gpsLng) : null,
        sentiment: aiAnalysis.sentiment,
        priority: aiAnalysis.priority,
        blockchainHash,
        status: 'SUBMITTED'
      }
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      referenceNo: complaint.referenceNo,
      blockchainHash: complaint.blockchainHash,
      sentiment: complaint.sentiment,
      priority: complaint.priority
    });

  } catch (error) {
    console.error('Error submitting complaint:', error);
    res.status(500).json({ 
      error: 'Failed to submit complaint',
      details: error.message 
    });
  }
});

// Track complaint by reference number
app.get('/api/complaints/:referenceNo', async (req, res) => {
  try {
    const { referenceNo } = req.params;

    const complaint = await prisma.complaint.findUnique({
      where: { referenceNo }
    });

    if (!complaint) {
      return res.status(404).json({ 
        error: 'Complaint not found',
        referenceNo 
      });
    }

    res.json({
      success: true,
      complaint: {
        referenceNo: complaint.referenceNo,
        title: complaint.title,
        description: complaint.description,
        category: complaint.category,
        ministry: complaint.ministry,
        status: complaint.status,
        sentiment: complaint.sentiment,
        priority: complaint.priority,
        location: complaint.location,
        createdAt: complaint.createdAt,
        updatedAt: complaint.updatedAt
      }
    });

  } catch (error) {
    console.error('Error tracking complaint:', error);
    res.status(500).json({ 
      error: 'Failed to track complaint',
      details: error.message 
    });
  }
});

// Admin: Get all complaints with filters
app.get('/api/admin/complaints', async (req, res) => {
  try {
    const { ministry, status, priority, limit = 50, offset = 0 } = req.query;

    const where = {};
    if (ministry) where.ministry = ministry;
    if (status) where.status = status;
    if (priority) where.priority = priority;

    const complaints = await prisma.complaint.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    const total = await prisma.complaint.count({ where });

    res.json({
      success: true,
      complaints,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    });

  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({ 
      error: 'Failed to fetch complaints',
      details: error.message 
    });
  }
});

// Admin: Get analytics and patterns
app.get('/api/admin/analytics', async (req, res) => {
  try {
    const totalComplaints = await prisma.complaint.count();

    // Group by ministry
    const byMinistry = await prisma.complaint.groupBy({
      by: ['ministry'],
      _count: true,
      orderBy: { _count: { ministry: 'desc' } }
    });

    // Group by status
    const byStatus = await prisma.complaint.groupBy({
      by: ['status'],
      _count: true
    });

    // Group by priority
    const byPriority = await prisma.complaint.groupBy({
      by: ['priority'],
      _count: true
    });

    // Group by sentiment
    const bySentiment = await prisma.complaint.groupBy({
      by: ['sentiment'],
      _count: true
    });

    // Recent complaints (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentCount = await prisma.complaint.count({
      where: {
        createdAt: { gte: sevenDaysAgo }
      }
    });

    res.json({
      success: true,
      analytics: {
        totalComplaints,
        recentComplaints: recentCount,
        byMinistry: byMinistry.map(item => ({
          ministry: item.ministry,
          count: item._count
        })),
        byStatus: byStatus.map(item => ({
          status: item.status,
          count: item._count
        })),
        byPriority: byPriority.map(item => ({
          priority: item.priority,
          count: item._count
        })),
        bySentiment: bySentiment.map(item => ({
          sentiment: item.sentiment,
          count: item._count
        }))
      }
    });

  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ 
      error: 'Failed to fetch analytics',
      details: error.message 
    });
  }
});

// Admin: Update complaint status
app.patch('/api/admin/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['SUBMITTED', 'UNDER_REVIEW', 'INVESTIGATING', 'RESOLVED', 'REJECTED'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status',
        validStatuses 
      });
    }

    const complaint = await prisma.complaint.update({
      where: { id },
      data: { status }
    });

    res.json({
      success: true,
      message: 'Complaint status updated',
      complaint
    });

  } catch (error) {
    console.error('Error updating complaint:', error);
    res.status(500).json({ 
      error: 'Failed to update complaint',
      details: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Ombudsman Portal API running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
