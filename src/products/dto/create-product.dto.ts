import { IsString, IsNotEmpty, IsNumber, IsEnum } from 'class-validator';
export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsNotEmpty()
  @IsString()
  owner: string;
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
  @IsNotEmpty()
  @IsNumber()
  dimensiton_x: number;
  @IsNotEmpty()
  @IsNumber()
  dimensiton_y: number;
  @IsNotEmpty()
  @IsNumber()
  dimensiton_z: number;
  @IsNotEmpty()
  // @IsEnum()
  category: string;
  @IsNotEmpty()
  @IsNumber()
  weight: number;
  @IsNotEmpty()
  @IsString()
  brand: string;
  @IsNotEmpty()
  @IsString()
  color: string;
}
