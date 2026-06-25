import { ApiProperty } from "@nestjs/swagger";
import { IsMongoId } from "class-validator";

export class CreateFavouriteDto {
    @ApiProperty({ description: 'ID of the product to favourite' })
    @IsMongoId()
    productId: string;
}
