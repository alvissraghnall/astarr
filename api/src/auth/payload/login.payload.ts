import { IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class UserLoginPayload {

    @ApiProperty({ description: 'Username to log in with' })
    @IsNotEmpty()
    username: string;

    @ApiProperty({ description: 'Password to log in with' })
    @IsNotEmpty()
    password: string;

}