import * as jwt from 'jsonwebtoken';

export interface JwtPayload {
  userId: string;
  email: string;
}

export const generateToken = (userId: string, email: string): string => {
  const secret = (process.env.JWT_SECRET || '') as jwt.Secret;
  const expiresEnv = process.env.JWT_EXPIRE;
  const options: jwt.SignOptions = {
    expiresIn: (expiresEnv ?? '7d') as jwt.SignOptions['expiresIn'],
  };
  return jwt.sign({ userId, email }, secret, options);
};

export const verifyToken = (token: string): JwtPayload => {
  const secret = (process.env.JWT_SECRET || '') as jwt.Secret;
  return jwt.verify(token, secret) as JwtPayload;
};