import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class WebLocalAuthGuard extends AuthGuard('web-local') {}
