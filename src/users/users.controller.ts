import { Controller, Get, NotFoundException, Param, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { AuthGuard, RolesGuard, Roles } from '../guards/index.js';
import { UserRole } from './enums/user.enum.js';

@UseGuards(AuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly userservice: UsersService) { }

    @Roles(UserRole.ADMIN)
    @Get('/alluser')
    async getAllUsersDB() {
        const result = await this.userservice.findAll()
        return {
            Users: result
        }
    }

    @Get(':id')
    async getuser(@Param('id') id: number) {
        const result = await this.userservice.findUser(id)
        if (!result) {
            throw new NotFoundException(`${id} not found`)
        }
        return {
            user: result
        }
    }

    @Get()
    async getUser(@Query('email') email: string, @Query('name') name: string) {
        const result = await this.userservice.findUserbyQuery(name, email);
        console.log(result, 'result')
        return {
            result
        }
    }

}
