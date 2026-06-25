import { ApiProperty } from "@nestjs/swagger";
import { IsMongoId, IsNotEmpty, IsNumber, Max, Min } from "class-validator";

export class CreateReviewDto {
    @ApiProperty({ description: 'ID of the product being reviewed' })
    @IsMongoId()
    productId: string;

    @ApiProperty({ description: 'Review rating (1-5)', minimum: 1, maximum: 5 })
    @IsNumber()
    @Min(1)
    @Max(5)
    rating: number;

    @ApiProperty({ description: 'Review comment' })
    @IsNotEmpty()
    comment: string;
}
