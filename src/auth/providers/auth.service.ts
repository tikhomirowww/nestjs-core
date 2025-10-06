import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from 'src/users/providers/users.service';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { HashingProvider } from './hashing.provider';
import { SignInDto } from '../dtos/signin.dto';
import { GenerateTokensProvider } from './generate-tokens.provider';
import { RefreshTokensProvider } from './refresh/refresh-tokens.provider';
import { Response } from 'express';
import jwtConfig from '../config/jwt.config';
import type { ConfigType } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    private readonly hashingProvider: HashingProvider,

    private readonly generateTokensProvider: GenerateTokensProvider,
    private readonly refreshTokensProvider: RefreshTokensProvider,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
  ) {}
  public async signIn(signInDto: SignInDto, response: Response) {
    const { email, password } = signInDto;
    let user: User | null = null;

    try {
      user = await this.usersRepository.findOneBy({ email });
    } catch (err) {
      // Log the actual error for debugging
      console.error('DB error while finding user:', err);
      throw new RequestTimeoutException('Something went wrong');
    }

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isCorrectPassword = await this.hashingProvider.comparePassword(
      password,
      user.password!,
    );

    if (!isCorrectPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { accessToken, refreshToken } =
      await this.generateTokensProvider.generateTokens(user);

    response.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.accessTokenTtl * 1000, // Convert to milliseconds
    });

    response.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.refreshTokenTtl * 1000, // Convert to milliseconds
    });

    return { accessToken, refreshToken };
  }

  public async refreshTokens(request: any, response: Response) {
    const refreshToken = request.cookies?.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    const { accessToken, refreshToken: newRefreshToken } =
      await this.refreshTokensProvider.refreshTokens(refreshToken);
    // Update HTTP-only cookies with new tokens
    response.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.accessTokenTtl * 1000,
    });

    response.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: this.jwtConfiguration.refreshTokenTtl * 1000,
    });

    return {
      message: 'Tokens refreshed successfully',
    };
  }

  public isAuth() {
    return true;
  }
}
