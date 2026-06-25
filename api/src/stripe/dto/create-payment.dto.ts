import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {

    @ApiProperty({ description: 'Stripe token ID' })
    tokenId: string;

    @ApiProperty({ description: 'Payment amount in cents' })
    amount: number;

    @ApiProperty({ description: 'Payment currency', required: false })
    currency?: string;
}
