import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { Request } from 'express';


@Injectable()
export class AuthGuard implements CanActivate{
     constructor(private jwtService: JwtService) {}
      async canActivate(context: ExecutionContext): Promise<boolean> {
        return false
      }
}