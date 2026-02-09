import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ required: true, unique: true }) // อีเมลห้ามซ้ำ และต้องมี
  email: string;

  @Prop({ required: true }) // รหัสผ่านต้องมี
  password: string;

  @Prop() 
  firstName: string;

  @Prop()
  lastName: string;

  @Prop({ default: 'user' }) // บทบาท (เผื่อไว้)
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);