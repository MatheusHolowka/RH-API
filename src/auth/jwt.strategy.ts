import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // 1. De onde o token será extraído? Do cabeçalho "Authorization"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // 2. Não queremos que tokens expirados passem
      ignoreExpiration: false,
      // 3. O SEGREDO para verificar a assinatura (TEM QUE SER O MESMO DO AuthModule)
      secretOrKey: 'SEU_SEGREDO_SUPER_SECRETO',
    });
  }

  // 4. Esta função é chamada DEPOIS que o token é verificado
  // O 'payload' é o que colocamos dentro do token no auth.service
  async validate(payload: any) {
    // O que esta função retorna será injetado no 'request.user'
    return {
      id: payload.sub,
      email: payload.email,
      tenantId: payload.tenantId,
      role: payload.role,
    };
  }
}