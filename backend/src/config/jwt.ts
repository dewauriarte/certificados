import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

export interface JwtPayload {
  userId: number;
  email: string;
  role?: string;
}

/**
 * Genera un token JWT con el payload proporcionado
 */
export const generateToken = (payload: JwtPayload): string => {
  // @ts-ignore - Issue with @types/jsonwebtoken version, expiresIn accepts string
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

/**
 * Verifica y decodifica un token JWT
 * @throws Error si el token es inválido o ha expirado
 */
export const verifyToken = (token: string): JwtPayload => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Token expirado');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Token inválido');
    }
    throw new Error('Error al verificar token');
  }
};

/**
 * Genera un refresh token con mayor duración
 */
export const generateRefreshToken = (payload: JwtPayload): string => {
  // @ts-ignore - Issue with @types/jsonwebtoken version, expiresIn accepts string
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d', // 7 días para refresh token
  });
};

/**
 * Decodifica un token sin verificar su firma (útil para inspeccionar)
 */
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwt.decode(token) as JwtPayload;
  } catch {
    return null;
  }
};
