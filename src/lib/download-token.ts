import jwt from "jsonwebtoken";

const SECRET = process.env.DOWNLOAD_TOKEN_SECRET ?? "change-me-in-production";
const EXPIRY_HOURS = 48;

export interface DownloadTokenPayload {
  orderId: string;
  productId: string;
  tokenId: string;
}

export function createDownloadJWT(payload: DownloadTokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: `${EXPIRY_HOURS}h` });
}

export function verifyDownloadJWT(token: string): DownloadTokenPayload {
  return jwt.verify(token, SECRET) as DownloadTokenPayload;
}

export function getExpiryDate(): Date {
  const d = new Date();
  d.setHours(d.getHours() + EXPIRY_HOURS);
  return d;
}

export { EXPIRY_HOURS };
