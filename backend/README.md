# SIPEJA Backend

Backend untuk aplikasi SIPEJA dengan fitur authentication.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Konfigurasi environment variable di `.env`:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

3. Jalankan server:
```bash
npm start
```

Untuk development dengan auto-reload:
```bash
npm run dev
```

## API Endpoints

### Authentication

#### Login
- **POST** `/api/auth/login`
- **Body**: 
```json
{
  "username": "admin",
  "password": "123456"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@sipeja.com",
    "name": "Administrator"
  }
}
```

#### Logout
- **POST** `/api/auth/logout`
- **Response**:
```json
{
  "success": true,
  "message": "Logout berhasil"
}
```

### Users

#### Get Profile
- **GET** `/api/users/profile`
- **Headers**: `Authorization: Bearer {token}`
- **Response**:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@sipeja.com",
    "name": "Administrator"
  }
}
```

#### Verify Token
- **GET** `/api/users/verify`
- **Headers**: `Authorization: Bearer {token}`
- **Response**:
```json
{
  "success": true,
  "message": "Token valid",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@sipeja.com",
    "name": "Administrator"
  }
}
```

## Default Users (untuk testing)

| Username | Password | Email |
|----------|----------|-------|
| admin | 123456 | admin@sipeja.com |
| user1 | 123456 | user1@sipeja.com |

## Fitur yang Sudah Diimplementasikan

✅ JWT Authentication
✅ Login endpoint
✅ Logout endpoint
✅ Token verification
✅ User profile endpoint
✅ CORS configuration
✅ Error handling
✅ Environment configuration

## Integrasi dengan Frontend

Update file login.jsx di frontend untuk menggunakan API:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/TampilanUtama');
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Gagal terhubung ke server');
  }
}
```

## Development

- Node.js v14 atau lebih tinggi
- npm v6 atau lebih tinggi
- Port 5000 (dapat diubah di .env)
