import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenDto } from 'src/auth/dtos/refresh-token.dto';
import jwtConfig from 'src/auth/config/jwt.config';
import type { ConfigType } from '@nestjs/config';
import { GenerateTokensProvider } from '../generate-tokens.provider';
import { UsersService } from 'src/users/providers/users.service';
import { IActiveUserData } from 'src/auth/interfaces/active-user.inteface';

@Injectable()
export class RefreshTokensProvider {
  constructor(
    private readonly jwtService: JwtService,

    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,

    private readonly generateTokensProvider: GenerateTokensProvider,

    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
  ) {}

  public async refreshTokens(refreshToken: string) {
    try {
      const { sub } = await this.jwtService.verifyAsync<
        Pick<IActiveUserData, 'sub'>
      >(refreshToken, {
        secret: this.jwtConfiguration.secret,
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
      });

      const user = await this.usersService.findOneById(sub);

      return await this.generateTokensProvider.generateTokens(user!);
    } catch (error) {
      throw new UnauthorizedException();
    }
  }
}
