import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose'; // เพิ่มบรรทัดนี้
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './user.schema'; // เพิ่มบรรทัดนี้ (ถ้าไฟล์ schema อยู่ในโฟลเดอร์ entities ให้แก้ path ให้ถูก)

@Module({
  imports: [
    // บรรทัดสำคัญ: บอกให้ MongoDB รู้จักตาราง User
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // ส่งออกไปให้ Login ใช้งาน
})
export class UsersModule {}