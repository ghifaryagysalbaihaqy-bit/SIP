/**
 * Jadwal Queue Management
 * Mengelola antrian pemrosesan jadwal dengan algoritma Queue
 */

import { Queue, PriorityQueue, CircularQueue } from './queue.js';

// Instantiate berbagai jenis queue untuk jadwal
export const jadwalQueue = new Queue();
export const jadwalPriorityQueue = new PriorityQueue();
export const jadwalCircularQueue = new CircularQueue(50); // Buffer untuk 50 jadwal

// Tracking statistik
export const queueStats = {
  totalProcessed: 0,
  totalAdded: 0,
  totalFailed: 0,
  lastProcessed: null,
  lastAdded: null,
  startTime: new Date()
};

/**
 * Fungsi untuk menambahkan jadwal ke queue
 */
export function addJadwalToQueue(jadwal) {
  try {
    const timestamp = new Date();
    const jadwalWithMetadata = {
      ...jadwal,
      id: jadwal.id || Date.now(),
      addedAt: timestamp,
      status: 'pending',
      processedAt: null
    };

    // Tambah ke semua queue type
    jadwalQueue.enqueue(jadwalWithMetadata);
    jadwalCircularQueue.enqueue(jadwalWithMetadata);

    queueStats.totalAdded++;
    queueStats.lastAdded = timestamp;

    return {
      success: true,
      message: 'Jadwal berhasil ditambahkan ke queue',
      jadwalId: jadwalWithMetadata.id,
      queueSize: jadwalQueue.size()
    };
  } catch (error) {
    queueStats.totalFailed++;
    return {
      success: false,
      message: 'Gagal menambahkan jadwal ke queue',
      error: error.message
    };
  }
}

/**
 * Fungsi untuk menambahkan jadwal dengan prioritas
 * Priority: 1 = urgent, 2 = high, 3 = normal, 4 = low, 5 = very low
 */
export function addJadwalToQueueWithPriority(jadwal, priority = 3) {
  try {
    const timestamp = new Date();
    const jadwalWithMetadata = {
      ...jadwal,
      id: jadwal.id || Date.now(),
      addedAt: timestamp,
      status: 'pending',
      processedAt: null,
      priority
    };

    jadwalPriorityQueue.enqueue(jadwalWithMetadata, priority);

    queueStats.totalAdded++;
    queueStats.lastAdded = timestamp;

    return {
      success: true,
      message: `Jadwal berhasil ditambahkan ke priority queue (Priority: ${priority})`,
      jadwalId: jadwalWithMetadata.id,
      priority: priority,
      queueSize: jadwalPriorityQueue.size()
    };
  } catch (error) {
    queueStats.totalFailed++;
    return {
      success: false,
      message: 'Gagal menambahkan jadwal ke priority queue',
      error: error.message
    };
  }
}

/**
 * Fungsi untuk memproses jadwal dari queue (FIFO)
 */
export function processJadwalFromQueue() {
  try {
    const result = jadwalQueue.dequeue();

    if (result.success) {
      // Update status jadwal
      result.data.status = 'processed';
      result.data.processedAt = new Date();

      queueStats.totalProcessed++;
      queueStats.lastProcessed = new Date();

      return {
        success: true,
        message: 'Jadwal berhasil diproses dari queue',
        jadwal: result.data,
        remainingInQueue: jadwalQueue.size()
      };
    }

    return result;
  } catch (error) {
    queueStats.totalFailed++;
    return {
      success: false,
      message: 'Gagal memproses jadwal dari queue',
      error: error.message
    };
  }
}

/**
 * Fungsi untuk memproses jadwal dari priority queue
 */
export function processJadwalFromPriorityQueue() {
  try {
    const result = jadwalPriorityQueue.dequeue();

    if (result.success) {
      // Update status jadwal
      result.data.status = 'processed';
      result.data.processedAt = new Date();

      queueStats.totalProcessed++;
      queueStats.lastProcessed = new Date();

      return {
        success: true,
        message: 'Jadwal berhasil diproses dari priority queue',
        jadwal: result.data,
        priority: result.priority,
        remainingInQueue: jadwalPriorityQueue.size()
      };
    }

    return result;
  } catch (error) {
    queueStats.totalFailed++;
    return {
      success: false,
      message: 'Gagal memproses jadwal dari priority queue',
      error: error.message
    };
  }
}

/**
 * Fungsi untuk melihat jadwal berikutnya tanpa menghapusnya
 */
export function peekNextJadwal() {
  return jadwalQueue.front();
}

/**
 * Fungsi untuk melihat jadwal dengan prioritas tertinggi
 */
export function peekHighestPriorityJadwal() {
  return jadwalPriorityQueue.front();
}

/**
 * Fungsi untuk mendapatkan semua jadwal dalam queue
 */
export function getAllJadwalInQueue() {
  return jadwalQueue.print();
}

/**
 * Fungsi untuk mendapatkan semua jadwal dalam priority queue
 */
export function getAllJadwalInPriorityQueue() {
  return jadwalPriorityQueue.print();
}

/**
 * Fungsi untuk mendapatkan semua jadwal dalam circular queue
 */
export function getAllJadwalInCircularQueue() {
  return jadwalCircularQueue.print();
}

/**
 * Fungsi untuk mencari jadwal berdasarkan nama
 */
export function findJadwalByName(nama) {
  return jadwalQueue.find(j => j.nama && j.nama.toLowerCase().includes(nama.toLowerCase()));
}

/**
 * Fungsi untuk menghapus jadwal dari queue berdasarkan ID
 */
export function removeJadwalFromQueue(jadwalId) {
  try {
    const result = jadwalQueue.remove(j => j.id === jadwalId);
    
    if (result.success) {
      return {
        success: true,
        message: 'Jadwal berhasil dihapus dari queue',
        jadwalId,
        remainingInQueue: jadwalQueue.size()
      };
    }

    return {
      success: false,
      message: 'Jadwal tidak ditemukan dalam queue',
      jadwalId
    };
  } catch (error) {
    return {
      success: false,
      message: 'Gagal menghapus jadwal dari queue',
      error: error.message
    };
  }
}

/**
 * Fungsi untuk kosongkan queue
 */
export function clearJadwalQueue() {
  return jadwalQueue.clear();
}

/**
 * Fungsi untuk kosongkan priority queue
 */
export function clearJadwalPriorityQueue() {
  return jadwalPriorityQueue.clear();
}

/**
 * Fungsi untuk mendapatkan statistik queue
 */
export function getQueueStatistics() {
  const uptime = new Date() - queueStats.startTime;
  
  return {
    success: true,
    statistics: {
      totalAdded: queueStats.totalAdded,
      totalProcessed: queueStats.totalProcessed,
      totalFailed: queueStats.totalFailed,
      currentQueueSize: jadwalQueue.size(),
      currentPriorityQueueSize: jadwalPriorityQueue.size(),
      currentCircularQueueSize: jadwalCircularQueue.size(),
      lastAdded: queueStats.lastAdded,
      lastProcessed: queueStats.lastProcessed,
      uptime: `${Math.floor(uptime / 1000)} detik`,
      startTime: queueStats.startTime
    }
  };
}

/**
 * Fungsi untuk reset semua queue
 */
export function resetAllQueues() {
  clearJadwalQueue();
  clearJadwalPriorityQueue();
  jadwalCircularQueue.clear();
  
  queueStats.totalProcessed = 0;
  queueStats.totalAdded = 0;
  queueStats.totalFailed = 0;
  queueStats.lastProcessed = null;
  queueStats.lastAdded = null;
  queueStats.startTime = new Date();

  return {
    success: true,
    message: 'Semua queue berhasil direset',
    resetTime: new Date()
  };
}

/**
 * Fungsi untuk batch processing jadwal
 * Memproses multiple jadwal sekaligus dengan delay
 */
export function batchProcessJadwal(count = 5, delayMs = 1000) {
  return new Promise((resolve) => {
    const processedJadwals = [];
    let processed = 0;

    const processingInterval = setInterval(() => {
      if (processed >= count || jadwalQueue.isEmpty()) {
        clearInterval(processingInterval);
        resolve({
          success: true,
          message: `${processed} jadwal berhasil diproses`,
          processedJadwals,
          remainingInQueue: jadwalQueue.size()
        });
        return;
      }

      const result = processJadwalFromQueue();
      if (result.success) {
        processedJadwals.push(result.jadwal);
        processed++;
      }
    }, delayMs);
  });
}
