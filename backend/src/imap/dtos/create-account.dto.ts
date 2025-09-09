import { IsString, IsNumber, IsOptional, IsIn, IsEmail, IsBoolean } from 'class-validator';

export class CreateAccountDto {
  @IsString()
  name: string;

  @IsString()
  host: string;

  @IsNumber()
  port: number;

  @IsOptional()
  @IsBoolean()
  secure?: boolean = true;

  @IsIn(['PLAIN', 'LOGIN', 'OAUTH2'])
  authType: 'PLAIN' | 'LOGIN' | 'OAUTH2';

  @IsOptional()
  @IsEmail()
  user?: string;

  @IsOptional()
  @IsString()
  pass?: string;

  @IsOptional()
  @IsString()
  oauthAccessToken?: string;

  @IsOptional()
  @IsString()
  oauthRefreshToken?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  folderPrefix?: string;
}
