import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose'; // 1. ต้อง import Document มาก่อน

// 2. บรรทัดนี้สำคัญมาก! เป็นการบอกว่า UserDocument คือ User + ความสามารถของ Mongo
export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  password: string;

  @Prop()
  firstName: string;

  @Prop()
  lastName: string;
}

export const UserSchema = SchemaFactory.createForClass(User);