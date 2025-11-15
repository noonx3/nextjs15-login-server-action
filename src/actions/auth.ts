'use server';

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { createToken } from '@/lib/jwt';
import { revalidatePath } from 'next/cache';
import { registerSchema, loginSchema } from '@/schemas/auth';

export async function registerAction(prevState: any, formData: FormData) {
  await connectDB();

  const data = Object.fromEntries(formData.entries());

  const parsed = registerSchema.safeParse(data);
  if (!parsed.success) {
    const errors = parsed.error.format();
    return {
      errors: {
        email: errors.email?._errors[0],
        password: errors.password?._errors[0],
      },
    };
  }

  const { email, password } = parsed.data;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return { error: 'Email นี้ถูกใช้งานแล้ว' };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = new User({ email, password: hashedPassword });
  await user.save();

  const token = await createToken({ userId: user._id.toString() });
  const cookieStore = await cookies()
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,  
  });

  revalidatePath('/');
  return { success: 'สมัครสมาชิกสำเร็จ!' };
}

export async function loginAction(prevState: any, formData: FormData) {
  await connectDB();

  const data = Object.fromEntries(formData.entries());
  const parsed = loginSchema.safeParse(data);

  if (!parsed.success) {
    const errors = parsed.error.format();
    return {
      errors: {
        email: errors.email?._errors[0],
        password: errors.password?._errors[0],
      },
    };
  }

  const { email, password } = parsed.data;

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return { error: 'Email หรือ password ไม่ถูกต้อง' };
  }

  const token = await createToken({ userId: user._id.toString() });
  const cookieStore = await cookies()
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  });

  revalidatePath('/');
  return { success: 'เข้าสู่ระบบสำเร็จ!' };
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.set('auth-token', '', { maxAge: -1 });
  redirect('/login');
}