import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config'
import { Injectable } from '@nestjs/common';


@Injectable()
export class PasswordUtility {
    constructor(private readonly config: ConfigService) { }

    async hashPassword(password: string) {
        const slat = Number(this.config.get<string>('password_salt'))

        const hashData = await bcrypt.hash(password, slat)
        return hashData;
    }

    async compareHash(data: string, hashdata: string) {

        return await bcrypt.compare(data, hashdata)
    }
}

