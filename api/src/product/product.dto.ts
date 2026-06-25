import { IsNotEmpty, IsArray, IsEmpty } from "class-validator";
import { Expose } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { ProductSize } from "./product-size";
import type { ObjectId } from "mongoose";
// import { DecorateAll } from "@/common/decorator/decorate-all.decorator";

// @DecorateAll(Expose)
export class ProductDTO {
	@ApiProperty({ description: "Product ID", type: String })
	@Expose()
	id?: string | ObjectId;

	@ApiProperty({ description: "Product title" })
	@IsNotEmpty()
	@Expose()
	title: string;

	@ApiProperty({ description: "Product description" })
	@IsNotEmpty()
	@Expose()
	desc: string;

	@ApiProperty({ description: "Product image URL" })
	@IsNotEmpty()
	@Expose()
	image: string;

	@ApiProperty({ description: "Product category" })
	@Expose()
	category: string;

	@ApiProperty({ description: "Available sizes", type: [String] })
	@Expose()
	sizes: ProductSize[];

	@ApiProperty({ description: "Available colors", type: [String] })
	@IsArray()
	@Expose()
	colors: string[];

	@ApiProperty({ description: "Product price", type: Number })
	@IsNotEmpty()
	@Expose()
	price: number;

	@ApiProperty({ description: "Product rating", type: Number })
	@Expose()
	rating: number;

	@ApiProperty({ description: "Discount percentage", type: Number })
	@Expose()
	discountPercentage?: number;

	@ApiProperty({ description: "Is discount active", type: Boolean })
	@IsEmpty()
	@Expose()
	discountIsActive: boolean;

	@ApiProperty({ description: "Is product in stock", type: Boolean })
	@Expose()
	inStock: boolean;

	@ApiProperty({ description: "Creation date" })
	@Expose()
	createdAt: Date;

	@ApiProperty({ description: "Last update date" })
	@Expose()
	updatedAt: Date;
}
