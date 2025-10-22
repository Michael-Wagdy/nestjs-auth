import { Inject, Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthJwtPayload } from './types/auth-jwtPayload';
import refreshJwtConfig from './config/refresh-jwt.config';
import * as config from '@nestjs/config';
@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService,private readonly jwtService: JwtService,
        @Inject(refreshJwtConfig.KEY) private refreshTokenConfig :config.ConfigType<typeof refreshJwtConfig>
    ) {}

    async validateUser(email: string, password: string ) {
        const user = await this.userService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException("User Not Found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException("Invalid Password");
        }
        return {id:user.id};
    }

    login(userId: number) {
        
        const payload : AuthJwtPayload = {sub:userId};
        const token =  this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload,
            this.refreshTokenConfig,
        );
        return {id:userId,token,refreshToken};
    }

    refresh(userId: number) {
        const payload : AuthJwtPayload = {sub:userId};
        const token =  this.jwtService.sign(payload);
      
        return token;
    }
}
