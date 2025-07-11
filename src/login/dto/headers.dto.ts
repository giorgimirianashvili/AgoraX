import { IsNotEmpty, IsString } from "class-validator";

export class Headers{
    @IsNotEmpty()
    @IsString()
    accesstoken: string;
}