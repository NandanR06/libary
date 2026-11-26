import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { type UserLoginDto, type CreateUserDto } from '../users/DTO/create.user.dto.js';

@Controller('auth')
export class AuthController {

    constructor(private readonly authservice: AuthService) { }

    // register the user 
    @Post('/register')
    registerUser(@Body() createUserDto: CreateUserDto) {
        return this.authservice.register(createUserDto);
    }

    @Post('/userlogin')
    userLogin(@Body() loginDto: UserLoginDto) {
        return this.authservice.userLogin(loginDto);
    }
}
