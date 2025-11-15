'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { registerAction } from '@/actions/auth';

export default function RegisterPage() {
    const [state, formAction] = useActionState(registerAction, null);
    const router = useRouter();
    const { pending } = useFormStatus();

   useEffect(() => {
        if (state?.success) {
            toast.success(state.success as string);
            router.push('/dashboard');
        } else if (state?.error) {
            toast.error(state.error as string);
        }
    }, [state, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <form action={formAction} className="p-8 bg-white rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6">สมัครสมาชิก</h2>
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
                        minLength={6}
                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    disabled={pending}
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
                >
                    {pending ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
                </button>
                <p className="mt-4 text-center">
                    มีบัญชีแล้ว? <a href="/login" className="text-blue-500">เข้าสู่ระบบ</a>
                </p>
            </form>
        </div>
    );
}