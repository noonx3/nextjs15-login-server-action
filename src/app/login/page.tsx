// app/login/page.tsx
'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { loginAction } from '@/actions/auth';

export default function LoginPage() {
    const [state, formAction] = useActionState(loginAction, null);
    const router = useRouter();
    const { pending } = useFormStatus();

    useEffect(() => {
        if (state?.success) {
            toast.success(state.success as string);
            router.push('/dashboard');
        } else if (state?.error) {
            toast.error(state.error as string);
        }else if (state?.errors?.email) {
            toast.error(state.errors.email as string);
        }else if (state?.errors?.password) {
            toast.error(state.errors.password as string);
        }
    }, [state, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <form action={formAction} className="p-8 bg-white rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6">เข้าสู่ระบบ</h2>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium mb-2">อีเมลล์</label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="password" className="block text-sm font-medium mb-2">รหัสผ่าน</label>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        required
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    disabled={pending}
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
                >
                    {pending ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                </button>
                <p className="mt-4 text-center">
                    ยังไม่มีบัญชี? <a href="/register" className="text-blue-500">สมัครสมาชิก</a>
                </p>
            </form>
        </div>
    );
}