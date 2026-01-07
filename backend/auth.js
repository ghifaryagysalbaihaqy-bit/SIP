import jwt from 'jsonwebtoken';

export function generateToken(user) {
  const token = jwt.sign(
    { 
      id: user.id, 
      username: user.username, 
      email: user.email,
      name: user.name 
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  return token;
}

export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    return null;
  }
}
