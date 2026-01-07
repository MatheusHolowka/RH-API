import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
// É só isso! Ele automaticamente usa a 'jwt.strategy.ts' que criamos.