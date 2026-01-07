import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Ler os 'roles' que o @Roles() decorator definiu
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(), // Pega do método
      context.getClass(),   // Pega da classe
    ]);

    // 2. Se a rota NÃO tem o @Roles(), permita o acesso
    if (!requiredRoles) {
      return true;
    }

    // 3. Obter o usuário (que o JwtAuthGuard já colocou no request)
    const { user } = context.switchToHttp().getRequest();

    // 4. Se não tiver usuário (JwtAuthGuard não rodou?), bloqueie
    if (!user) {
      throw new ForbiddenException('Usuário não autenticado.');
    }

    // 5. Verificar se o 'user.role' está na lista de 'requiredRoles'
    const hasRole = requiredRoles.some((role) => user.role === role);

    if (hasRole) {
      return true; // Permitido!
    }

    // 6. Se não tem a permissão, bloqueie
    throw new ForbiddenException(
      'Você não tem permissão para acessar este recurso.',
    );
  }
}