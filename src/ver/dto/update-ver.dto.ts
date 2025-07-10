import { PartialType } from '@nestjs/mapped-types';
import { CreateVerDto } from './create-ver.dto';

export class UpdateVerDto extends PartialType(CreateVerDto) {}
