/**
 * Queue Management Routes
 * Endpoint untuk manage dan monitoring Queue
 */

import express from 'express';
import {
  addJadwalToQueue,
  addJadwalToQueueWithPriority,
  processJadwalFromQueue,
  processJadwalFromPriorityQueue,
  peekNextJadwal,
  peekHighestPriorityJadwal,
  getAllJadwalInQueue,
  getAllJadwalInPriorityQueue,
  getAllJadwalInCircularQueue,
  findJadwalByName,
  removeJadwalFromQueue,
  clearJadwalQueue,
  clearJadwalPriorityQueue,
  getQueueStatistics,
  resetAllQueues,
  batchProcessJadwal
} from '../jadwalQueue.js';

const router = express.Router();

/**
 * POST /api/queue/add
 * Menambahkan jadwal ke queue biasa
 */
router.post('/add', (req, res) => {
  try {
    const { nama, waktu } = req.body;

    if (!nama || !waktu) {
      return res.status(400).json({
        success: false,
        message: 'Nama dan waktu jadwal harus diisi'
      });
    }

    const result = addJadwalToQueue({ nama, waktu });
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menambah jadwal ke queue',
      error: error.message
    });
  }
});

/**
 * POST /api/queue/add-priority
 * Menambahkan jadwal ke priority queue
 * Priority: 1 = urgent, 2 = high, 3 = normal, 4 = low, 5 = very low
 */
router.post('/add-priority', (req, res) => {
  try {
    const { nama, waktu, priority = 3 } = req.body;

    if (!nama || !waktu) {
      return res.status(400).json({
        success: false,
        message: 'Nama dan waktu jadwal harus diisi'
      });
    }

    if (priority < 1 || priority > 5) {
      return res.status(400).json({
        success: false,
        message: 'Priority harus antara 1 (urgent) sampai 5 (very low)'
      });
    }

    const result = addJadwalToQueueWithPriority({ nama, waktu }, priority);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menambah jadwal ke priority queue',
      error: error.message
    });
  }
});

/**
 * POST /api/queue/process
 * Memproses (menghapus) jadwal dari depan queue
 */
router.post('/process', (req, res) => {
  try {
    const result = processJadwalFromQueue();
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat memproses jadwal',
      error: error.message
    });
  }
});

/**
 * POST /api/queue/process-priority
 * Memproses jadwal dari priority queue
 */
router.post('/process-priority', (req, res) => {
  try {
    const result = processJadwalFromPriorityQueue();
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat memproses jadwal priority',
      error: error.message
    });
  }
});

/**
 * POST /api/queue/batch-process
 * Memproses multiple jadwal sekaligus
 */
router.post('/batch-process', async (req, res) => {
  try {
    const { count = 5, delayMs = 1000 } = req.body;

    if (count < 1 || count > 100) {
      return res.status(400).json({
        success: false,
        message: 'Count harus antara 1 sampai 100'
      });
    }

    const result = await batchProcessJadwal(count, delayMs);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat batch process jadwal',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/peek
 * Melihat jadwal berikutnya tanpa menghapusnya
 */
router.get('/peek', (req, res) => {
  try {
    const result = peekNextJadwal();
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat melihat jadwal',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/peek-priority
 * Melihat jadwal dengan priority tertinggi
 */
router.get('/peek-priority', (req, res) => {
  try {
    const result = peekHighestPriorityJadwal();
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat melihat jadwal priority',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/all
 * Mendapatkan semua jadwal dalam queue
 */
router.get('/all', (req, res) => {
  try {
    const result = getAllJadwalInQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data queue',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/all-priority
 * Mendapatkan semua jadwal dalam priority queue
 */
router.get('/all-priority', (req, res) => {
  try {
    const result = getAllJadwalInPriorityQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data priority queue',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/all-circular
 * Mendapatkan semua jadwal dalam circular queue
 */
router.get('/all-circular', (req, res) => {
  try {
    const result = getAllJadwalInCircularQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data circular queue',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/search?nama=nama_jadwal
 * Mencari jadwal berdasarkan nama
 */
router.get('/search', (req, res) => {
  try {
    const { nama } = req.query;

    if (!nama) {
      return res.status(400).json({
        success: false,
        message: 'Parameter nama harus diisi'
      });
    }

    const result = findJadwalByName(nama);
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mencari jadwal',
      error: error.message
    });
  }
});

/**
 * DELETE /api/queue/remove/:jadwalId
 * Menghapus jadwal dari queue berdasarkan ID
 */
router.delete('/remove/:jadwalId', (req, res) => {
  try {
    const { jadwalId } = req.params;
    const result = removeJadwalFromQueue(parseInt(jadwalId));
    const statusCode = result.success ? 200 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menghapus jadwal',
      error: error.message
    });
  }
});

/**
 * DELETE /api/queue/clear
 * Kosongkan seluruh queue biasa
 */
router.delete('/clear', (req, res) => {
  try {
    const result = clearJadwalQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengosongkan queue',
      error: error.message
    });
  }
});

/**
 * DELETE /api/queue/clear-priority
 * Kosongkan seluruh priority queue
 */
router.delete('/clear-priority', (req, res) => {
  try {
    const result = clearJadwalPriorityQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengosongkan priority queue',
      error: error.message
    });
  }
});

/**
 * GET /api/queue/stats
 * Mendapatkan statistik queue
 */
router.get('/stats', (req, res) => {
  try {
    const result = getQueueStatistics();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil statistik queue',
      error: error.message
    });
  }
});

/**
 * POST /api/queue/reset
 * Reset semua queue
 */
router.post('/reset', (req, res) => {
  try {
    const result = resetAllQueues();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat reset queue',
      error: error.message
    });
  }
});

export default router;
