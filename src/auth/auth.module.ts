import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { MobileLocalAuthGuard } from './guards/mobile-local-auth.guard';
import { WebLocalAuthGuard } from './guards/web-local-auth.guard';
import { MobileLocalStrategy } from './strategies/mobile-local.strategy';
import { SessionSerializer } from './serializers/session.serializer';
import { WebLocalStrategy } from './strategies/web-local.strategy';

@Module({
  imports: [PassportModule.register({ session: true })],
  controllers: [AuthController],
  providers: [
    AuthService,
    SessionSerializer,
    WebLocalStrategy,
    MobileLocalStrategy,
    WebLocalAuthGuard,
    MobileLocalAuthGuard,
  ],
  exports: [AuthService],
})
export class AuthModule {}
