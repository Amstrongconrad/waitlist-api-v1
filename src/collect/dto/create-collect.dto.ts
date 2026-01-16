import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateCollectDto {
  @IsString()
  username: string;
  @IsEmail()
  email: string;
  @IsString()
  domain: string;
  @IsString()
  @IsOptional()
  comment: string;
}
