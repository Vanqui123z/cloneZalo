import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as admin from 'firebase-admin';
import { users } from '../db/schema/user.schema';
import { LoginDto } from 'src/DTO/loginDTO';
import { eq } from 'drizzle-orm';
import { SetPasswordDto } from 'src/DTO/SetPasswordDto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @Inject('DRIZZLE_DB') private readonly db: any,
    @Inject('FIREBASE_ADMIN') private firebase: admin.app.App,
    private readonly jwt: JwtService,
  ) { }

  async findAll() {
    return this.db.select().from(users);
  }
  async checkLogin(loginDto: LoginDto) {
    const { phone, password } = loginDto;
    const checkpass = await bcrypt.hash(password, 10);
    // find user by phone
    const result = await this.db.select().from(users).where(eq(users.phone, phone)).limit(1);
    const user = result[0];

    //  check 
    if (!user) {
      return {
        message: 'Login failed: User not found',
        user: null,
      };
    }
    if (!await bcrypt.compare(password, user.password)) {
      return {
        message: 'Login failed: Incorrect password',
        user: null,
      };
    }
    //  sucess

    return {
      message: 'Login successful',
      user: {
        id: user.id,
        phone: user.phone,
      },
    }
  }

  async register(registerDto: LoginDto) {
    const { phone, password } = registerDto;

    // check if user already exists
    const existingUser = await this.db.select().from(users).where(eq(users.phone, phone)).limit(1);
    if (existingUser.length > 0) {
      return {
        message: 'Registration failed: User already exists',
        user: null,
      };
    }
    // Insert new user
    const hash = await bcrypt.hash(password, 10);
    const newUser = await this.db.insert(users).values({ phone, password: hash }).returning();
    return {
      message: 'Registration successful',
      user: newUser[0],
    };
  }

  async logout(userId: string) {
    return {
      message: `User with ID ${userId} logged out successfully`,
    };
  }

  async verifyOtp(firebaseIdToken: string) {
    const decoded = await this.firebase
      .auth()
      .verifyIdToken(firebaseIdToken);

    if (!decoded.phone_number) {
      throw new UnauthorizedException();
    }

    const otpSessionToken = this.jwt.sign(
      {
        phone: decoded.phone_number,
        type: 'OTP_VERIFIED',
      },
      { expiresIn: '5m' },
    );

    return {
      otpSessionToken,
    };
  }
  async setPassword(dto: SetPasswordDto) {
  const payload = await this.firebase.auth().verifyIdToken(dto.otpSessionToken);
  console.log('OTP session payload:', payload);
  console.log('Setting password for phone:', payload.phone_number);


  const hash = await bcrypt.hash(dto.password, 10);
  console.log('Hashed password:', hash);

  // Check if user already exists
  await this.db.insert(users).values({
    phone: payload.phone_number,
    password: hash,
  });

  return { message: 'User created successfully',type:'success' };
}

}
