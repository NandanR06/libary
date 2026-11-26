import {
    Injectable,
    BadRequestException,
    UnauthorizedException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { type CreateUserDto } from '../users/DTO/create.user.dto.js';
import { PasswordUtility } from '../common/utility/password.utility.js';
import { JwtUtility } from '../common/utility/jwt.utility.js';

@Injectable()
export class AuthService {

    constructor(
        private readonly datasource: DataSource,
        private readonly passwordutility: PasswordUtility,
        private readonly jwt: JwtUtility
    ) { }

    async register(createUser: CreateUserDto) {
        const { name, password, email, role } = createUser;

        const hastpassword = await this.passwordutility.hashPassword(password);

        const res = await this.datasource.query(
            `INSERT INTO USERS(name, password, email, role)
            VALUES($1, $2, $3, $4)
            RETURNING id, name, email, role`,
            [name, hastpassword, email, role]
        )
        return res[0]
    }

    async userLogin(loginData: { email?: string; password?: string }) {
        const { email, password } = loginData;

        // 1. Both email and password must be provided
        if (!email || !password) {
            throw new BadRequestException('Please provide both email and password');
        }

        // 2. Fetch user by email
        const res = await this.datasource.query(
            `SELECT * FROM users WHERE email = $1`,
            [email]
        );

        if (!res || res.length === 0) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const user = res[0];

        // 4. Compare passwords
        const passwordMatch = await this.passwordutility.compareHash(password, user.password);
        if (!passwordMatch) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // 5. Generate Access Token
        const accessToken = await this.jwt.generateAccessToken({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        });

        return {
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    }
}
