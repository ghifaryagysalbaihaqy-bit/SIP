# SETUP SIPEJA - Frontend & Backend

## 1. Setup Backend

### a. Install Dependencies Backend
```bash
cd backend
npm install
```

### b. Jalankan Backend
```bash
npm start
```
atau untuk development dengan auto-reload:
```bash
npm run dev
```

Backend akan berjalan di: **http://localhost:5000**

---

## 2. Setup Frontend

### a. Install Dependencies Frontend (jika belum)
```bash
cd SIPEJA
npm install
```

### b. Jalankan Frontend
```bash
npm run dev
```

Frontend akan berjalan di: **http://localhost:5173** (atau port lain yang ditunjukkan)

---

## 3. Testing Login

### Data Login Default:
| Username | Password |
|----------|----------|
| admin | 123456 |
| user1 | 123456 |

### Langkah Testing:
1. Buka http://localhost:5173
2. Login dengan username dan password di atas
3. Setelah login sukses, akan redirect ke halaman TampilanUtama
4. Token disimpan di localStorage

---

## 4. Integrasi yang Sudah Dilakukan

✅ **Login Page** - Terkoneksi ke backend API
✅ **Protected Routes** - Halaman hanya bisa diakses jika sudah login
✅ **API Helper** - `src/api/api.js` untuk kemudahan request API
✅ **Token Management** - Otomatis simpan & kirim token di request
✅ **CORS** - Sudah dikonfigurasi di backend

---

## 5. Struktur File yang Ditambahkan

### Frontend:
```
src/
├── api/
│   └── api.js              (API helper & authentication)
├── components/
│   └── ProtectedRoute.jsx  (Route yang membutuhkan login)
```

### Backend:
```
backend/
├── server.js              (Main server)
├── auth.js               (JWT token handling)
├── database.js           (User data)
├── package.json
├── .env
├── .gitignore
├── README.md
└── routes/
    ├── auth.js           (Login & logout)
    └── users.js          (Profile & verify token)
```

---

## 6. Menggunakan API di Komponen Lain

### Contoh Login:
```javascript
import { authAPI, setAuthToken, setUserData } from '../api/api'

const response = await authAPI.login(username, password)
if (response.success) {
  setAuthToken(response.token)
  setUserData(response.user)
}
```

### Contoh Get Profile (Protected):
```javascript
import { userAPI } from '../api/api'

const response = await userAPI.getProfile()
console.log(response.user)
```

### Contoh Logout:
```javascript
import { authAPI, clearAuth } from '../api/api'

const response = await authAPI.logout()
clearAuth() // Hapus token & user dari localStorage
```

---

## 7. Troubleshooting

### Error: "Gagal terhubung ke server"
- ✅ Pastikan backend sudah berjalan di port 5000
- ✅ Cek `.env` di backend folder

### Error: "CORS error"
- ✅ Frontend port harus `http://localhost:5173`
- ✅ Backend CORS sudah dikonfigurasi untuk port ini

### Login tidak berhasil
- ✅ Gunakan username & password default (admin / 123456)
- ✅ Buka DevTools (F12) untuk melihat error detail

---

## 8. Environment Setup

### Backend .env:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

---

## 9. Next Steps (Opsional)

- [ ] Integrate dengan database asli (MySQL, PostgreSQL)
- [ ] Hash password lebih aman saat register
- [ ] Refresh token mechanism
- [ ] Email verification
- [ ] Reset password feature
