import { registerAs } from "@nestjs/config";
import { JwtSignOptions } from "@nestjs/jwt";
type JwtExpiresIn = number | `${number}${'s'|'m'|'h'|'d'|'w'|'y'}`;

export default registerAs('refreshJwt', (): JwtSignOptions => ({
    secret: process.env.REFRESH_JWT_SECRET || 'your-refresh-secret',
    expiresIn: process.env.REFRESH_JWT_EXPIRE_IN as JwtExpiresIn || '8d',

}));