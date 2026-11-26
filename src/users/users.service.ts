import { BadRequestException, Injectable, NotFoundException, Param } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class UsersService {

    constructor(private readonly datasource: DataSource) { }

    async findAll() {
        const res = await this.datasource.query(`select id, name, email, role from users`)
        return res
    }

    async findUser(id: number) {
        const res = await this.datasource.query(
            `select name, email from users
        where id = $1;`,
            [id]
        )
        if (!res || res.length === 0) {
            throw new NotFoundException("user not found")
        }
        return res[0];
    }

    async findUserbyQuery(name?: string, email?: string) {

        let querydata: any[] = []
        let value: any[] = [];
        if (name) {
            value.push(name)

            querydata.push(`name = $${value.length}`)
        }
        if (email) {
            value.push(email)

            querydata.push(`email = $${value.length}`)

        }

        if (querydata.length === 0) {
            throw new BadRequestException('Please provide at least a name or an email');
        }
        let condition = querydata.join(' and ')
        console.log(condition, value)
        const res = await this.datasource.query(
            `select  name, email from users
             where ${condition}`,
            value
        )

        console.log(res)
        return res
    }
}
