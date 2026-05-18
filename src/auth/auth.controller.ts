import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { LoginDto } from './dto/login.dto';
import { MobileLocalAuthGuard } from './guards/mobile-local-auth.guard';
import { WebLocalAuthGuard } from './guards/web-local-auth.guard';

const WEB_SESSION_TTL = 1000 * 60 * 60 * 8;
const MOBILE_SESSION_TTL = 1000 * 60 * 60 * 24 * 365;

@Controller('auth')
export class AuthController {
  @UseGuards(WebLocalAuthGuard)
  @Post('web/login')
  webLogin(@Req() req: Request & { user?: unknown; session?: any }, @Body() _login: LoginDto) {
    if (req.session) {
      req.session.cookie.maxAge = WEB_SESSION_TTL;
    }

    return {
      message: 'Sesión web iniciada',
      user: req.user ?? null,
      sessionId: req.sessionID,
      expiresInMs: WEB_SESSION_TTL,
    };
  }

  @UseGuards(MobileLocalAuthGuard)
  @Post('mobile/login')
  mobileLogin(@Req() req: Request & { user?: unknown; session?: any }, @Body() _login: LoginDto) {
    if (req.session) {
      req.session.cookie.maxAge = MOBILE_SESSION_TTL;
    }

    return {
      message: 'Sesión móvil iniciada',
      user: req.user ?? null,
      sessionId: req.sessionID,
      expiresInMs: MOBILE_SESSION_TTL,
    };
  }

  @Get('web/me')
  webMe(@Req() req: Request & { user?: unknown }) {
    return { user: req.user ?? null };
  }

  @Get('mobile/me')
  mobileMe(@Req() req: Request & { user?: unknown }) {
    return { user: req.user ?? null };
  }

  @Post('web/logout')
  webLogout(@Req() req: Request & { logout?: (cb: (err?: unknown) => void) => void; session?: any }) {
    if (!req.logout) {
      if (req.session) {
        req.session.destroy(() => undefined);
      }

      return { message: 'Sesión web cerrada' };
    }

    req.logout((error) => {
      if (req.session) {
        req.session.destroy(() => undefined);
      }

      if (error) {
        throw error;
      }
    });

    return { message: 'Sesión web cerrada' };
  }

  @Post('mobile/logout')
  mobileLogout(@Req() req: Request & { logout?: (cb: (err?: unknown) => void) => void; session?: any }) {
    if (!req.logout) {
      if (req.session) {
        req.session.destroy(() => undefined);
      }

      return { message: 'Sesión móvil cerrada' };
    }

    req.logout((error) => {
      if (req.session) {
        req.session.destroy(() => undefined);
      }

      if (error) {
        throw error;
      }
    });

    return { message: 'Sesión móvil cerrada' };
  }
}
