# Queue Algorithm Implementation - SIPEJA Backend

Backend SIPEJA sekarang menggunakan **Queue Data Structure** untuk mengelola antrian jadwal dengan 3 tipe implementasi:

## 📚 Tipe Queue yang Diimplementasikan

### 1. **Simple Queue (FIFO - First In First Out)**
- Elemen yang dimasukkan pertama akan diproses pertama
- Digunakan untuk pemrosesan jadwal secara berurutan
- File: `queue.js` - Class `Queue`

**Karakteristik:**
- Operasi enqueue O(1) - push ke belakang
- Operasi dequeue O(n) - shift dari depan
- Cocok untuk task processing dengan urutan

### 2. **Priority Queue**
- Elemen dengan prioritas tinggi diproses lebih dulu
- Prioritas: 1 (urgent) sampai 5 (very low)
- File: `queue.js` - Class `PriorityQueue`

**Karakteristik:**
- Operasi enqueue O(n) - cari posisi berdasarkan priority
- Operasi dequeue O(1) - ambil dari depan
- Cocok untuk jadwal dengan berbagai urgency level

### 3. **Circular Queue**
- Queue dengan ukuran tetap (buffer)
- Elemen ditempatkan secara circular di array
- File: `queue.js` - Class `CircularQueue`

**Karakteristik:**
- Operasi enqueue O(1) - constant time
- Operasi dequeue O(1) - constant time
- Efisien memory usage dengan kapasitas tetap
- Default capacity: 50 jadwal

---

## 🔧 File-File Queue

### 1. **backend/queue.js**
Implementasi tiga jenis queue data structure dengan method lengkap:

```javascript
// Import
import { Queue, PriorityQueue, CircularQueue } from './queue.js'

// Penggunaan Simple Queue
const myQueue = new Queue()
myQueue.enqueue({ nama: 'Jadwal 1', waktu: '2025-01-05' })
const item = myQueue.dequeue()

// Penggunaan Priority Queue
const priorityQueue = new PriorityQueue()
priorityQueue.enqueue({ nama: 'Urgent Jadwal' }, 1) // Priority 1
```

### 2. **backend/jadwalQueue.js**
Manager untuk jadwal dengan fitur lengkap:
- `addJadwalToQueue(jadwal)` - Tambah ke queue biasa
- `addJadwalToQueueWithPriority(jadwal, priority)` - Tambah dengan priority
- `processJadwalFromQueue()` - Proses dari queue biasa
- `processJadwalFromPriorityQueue()` - Proses dari priority queue
- `getAllJadwalInQueue()` - Lihat semua jadwal dalam queue
- `removeJadwalFromQueue(jadwalId)` - Hapus jadwal tertentu
- `getQueueStatistics()` - Statistik queue
- `batchProcessJadwal(count, delayMs)` - Batch processing

### 3. **backend/routes/queue.js**
REST API endpoints untuk queue management

---

## 🌐 API Endpoints

### Queue Management Endpoints

#### **POST /api/queue/add**
Tambah jadwal ke queue biasa
```json
{
  "nama": "Meeting Tim",
  "waktu": "2025-01-05T10:00:00"
}
```

#### **POST /api/queue/add-priority**
Tambah jadwal dengan prioritas
```json
{
  "nama": "Emergency Fix",
  "waktu": "2025-01-05T10:00:00",
  "priority": 1
}
```
Priority: 1 (urgent) - 5 (very low)

#### **POST /api/queue/process**
Proses jadwal dari depan queue
Response: Jadwal yang diproses

#### **POST /api/queue/process-priority**
Proses jadwal dengan prioritas tertinggi
Response: Jadwal dengan priority tertinggi

#### **POST /api/queue/batch-process**
Batch process multiple jadwal
```json
{
  "count": 5,
  "delayMs": 1000
}
```

#### **GET /api/queue/peek**
Lihat jadwal berikutnya tanpa menghapusnya

#### **GET /api/queue/peek-priority**
Lihat jadwal priority tertinggi tanpa menghapusnya

#### **GET /api/queue/all**
Dapatkan semua jadwal dalam queue

#### **GET /api/queue/all-priority**
Dapatkan semua jadwal dalam priority queue

#### **GET /api/queue/all-circular**
Dapatkan semua jadwal dalam circular queue

#### **GET /api/queue/search?nama=nama_jadwal**
Cari jadwal berdasarkan nama

#### **DELETE /api/queue/remove/:jadwalId**
Hapus jadwal spesifik dari queue

#### **DELETE /api/queue/clear**
Kosongkan seluruh queue

#### **DELETE /api/queue/clear-priority**
Kosongkan seluruh priority queue

#### **GET /api/queue/stats**
Dapatkan statistik queue
```json
{
  "totalAdded": 10,
  "totalProcessed": 3,
  "totalFailed": 0,
  "currentQueueSize": 7,
  "currentPriorityQueueSize": 0,
  "currentCircularQueueSize": 7,
  "lastAdded": "2025-01-05T10:30:00",
  "lastProcessed": "2025-01-05T10:31:00",
  "uptime": "120 detik"
}
```

#### **POST /api/queue/reset**
Reset semua queue dan statistik

---

## 📊 Contoh Penggunaan

### Scenario 1: Proses Jadwal Berurutan
```bash
# 1. Tambah jadwal
curl -X POST http://localhost:5000/api/queue/add \
  -H "Content-Type: application/json" \
  -d '{"nama":"Meeting","waktu":"2025-01-05T10:00:00"}'

# 2. Lihat jadwal berikutnya
curl http://localhost:5000/api/queue/peek

# 3. Proses jadwal
curl -X POST http://localhost:5000/api/queue/process

# 4. Lihat statistik
curl http://localhost:5000/api/queue/stats
```

### Scenario 2: Priority-Based Processing
```bash
# 1. Tambah jadwal urgent
curl -X POST http://localhost:5000/api/queue/add-priority \
  -H "Content-Type: application/json" \
  -d '{"nama":"Emergency","waktu":"2025-01-05T10:00:00","priority":1}'

# 2. Tambah jadwal normal
curl -X POST http://localhost:5000/api/queue/add-priority \
  -H "Content-Type: application/json" \
  -d '{"nama":"Regular","waktu":"2025-01-05T11:00:00","priority":3}'

# 3. Proses - yang urgent diproses duluan
curl -X POST http://localhost:5000/api/queue/process-priority
```

---

## 🧮 Time Complexity

### Simple Queue
| Operation | Complexity |
|-----------|-----------|
| enqueue() | O(1) |
| dequeue() | O(n) |
| peek() | O(1) |
| size() | O(1) |
| clear() | O(1) |

### Priority Queue
| Operation | Complexity |
|-----------|-----------|
| enqueue() | O(n) |
| dequeue() | O(1) |
| peek() | O(1) |
| size() | O(1) |

### Circular Queue
| Operation | Complexity |
|-----------|-----------|
| enqueue() | O(1) |
| dequeue() | O(1) |
| peek() | O(1) |
| size() | O(1) |

---

## 🎯 Use Cases

1. **Simple Queue** - Pemrosesan jadwal sesuai urutan masuk
2. **Priority Queue** - Jadwal urgent diproses lebih dulu
3. **Circular Queue** - Buffer fixed-size untuk caching jadwal

---

## 📝 Data Structure Comparison

```
Simple Queue:    [J1] → [J2] → [J3] → [J4] → OUT
                  ↑                           ↓
                 IN                        Process

Priority Queue: [Urgent] → [High] → [Normal] → [Low]
                Priority order dibanding urutan masuk

Circular Queue: [J1][J2][J3][J4][J5]
                 ↑                   ↑
                Front              Rear
                (reuses old positions)
```

---

## ✅ Features

- ✅ 3 jenis Queue implementation
- ✅ RESTful API endpoints lengkap
- ✅ Queue statistics & monitoring
- ✅ Priority-based scheduling
- ✅ Batch processing support
- ✅ Search & filter functionality
- ✅ Queue reset & clear operations

---

## 🚀 Integrasi di Server

File `backend/server.js` sudah terintegrasi:

```javascript
import queueRoutes from './routes/queue.js'

app.use('/api/queue', queueRoutes)
```

Semua endpoint queue tersedia di `/api/queue/*`

