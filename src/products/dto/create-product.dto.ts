import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsNotEmpty()
  @IsString()
  owner: string;
  @Type(() => Number)
  @IsNotEmpty()
  @IsNumber()
  price: number;
  @IsNotEmpty()
  @IsString()
  description: string;
  @IsNotEmpty()
  images: string[];
  @IsNotEmpty()
  @IsNumber()
  quantity: number;
  @Type(() => Number)
  @IsNotEmpty()
  @IsNumber()
  weight: number;
  @IsNotEmpty()
  @IsString()
  brand: string;
  @IsNotEmpty()
  @IsString()
  color: string;
  @IsNotEmpty()
  @IsString()
  dimensions: string;
}
