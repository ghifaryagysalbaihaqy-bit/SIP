// Database in-memory (untuk development, nanti bisa diganti dengan database asli)
export const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2a$10$TjkQo2A38AD0WKZrj2qkD.38mmX8NQekCMNwohILPZA7JaYbmILv2', // password: 123456
    email: 'admin@sipeja.com',
    name: 'Administrator'
  },
  {
    id: 2,
    username: 'user1',
    password: '$2a$10$TjkQo2A38AD0WKZrj2qkD.38mmX8NQekCMNwohILPZA7JaYbmILv2', // password: 123456
    email: 'user1@sipeja.com',
    name: 'User Satu'
  }
];

// Fungsi untuk mencari user berdasarkan username
export function findUserByUsername(username) {
  return users.find(user => user.username === username);
}

// Fungsi untuk mencari user berdasarkan id
export function findUserById(id) {
  return users.find(user => user.id === id);
}
