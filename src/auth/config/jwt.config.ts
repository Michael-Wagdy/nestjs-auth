import { registerAs } from "@nestjs/config";
import { JwtModuleOptions } from "@nestjs/jwt";
type JwtExpiresIn = number | `${number}${'s'|'m'|'h'|'d'|'w'|'y'}`;

export default registerAs('jwt', (): JwtModuleOptions => ({
    secret: process.env.JWT_SECRET || 'secretKey',
    signOptions: { expiresIn: process.env.JWT_EXPIRE_IN as JwtExpiresIn ||'15s' },
}));