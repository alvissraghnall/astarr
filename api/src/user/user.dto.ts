import { Exclude, Expose } from 'class-transformer';
import { IsEmail, IsEmpty, IsNotEmpty, MinLength, } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from './user-role';
import { User } from './user.schema';
import { DecorateAll } from '@/common/decorator/decorate-all.decorator';

// @DecorateAll(Expose)
export class UserDTO {

    @ApiProperty({ description: 'User ID' })
    @Expose()
    id?: string;

    @ApiProperty({ description: 'Username', minLength: 3 })
    @IsNotEmpty()
    @Expose()
    @MinLength(3, { message: "username must have at least 3 characters." })
    username: string;

    @ApiProperty({ description: 'User email' })
    @Expose()
    @IsEmail()
    email: string;

    @ApiProperty({ description: 'Password', minLength: 8 })
    @IsNotEmpty()
    @MinLength(8, { message: "Password must have at least 8 characters." })
    password: string;

    @ApiProperty({ description: 'User role', enum: ['user', 'admin'] })
    @IsEmpty()
    role: Role;

    @ApiProperty({ description: 'Creation date' })
    @Expose()
    createdAt?: Date;

    @ApiProperty({ description: 'Last update date' })
    @Expose()
    updatedAt?: Date;

    constructor(
        id?: string,
        username?: string, email?: string,
        password?: string, role?: Role,
        createdAt?: Date, updatedAt?: Date
    ) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = role;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

}

// @DecorateAll(Expose)
export class UserWithoutPassword extends UserDTO {

    @Exclude()
    password: string;

    constructor(partial?: Partial<UserWithoutPassword>) {
        super();
        Object.assign<UserWithoutPassword, Partial<User>>(this, partial);
    }
}