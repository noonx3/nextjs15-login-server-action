import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/jwt';
import { redirect } from 'next/navigation';
import { logoutAction } from '@/actions/auth';

export default async function Dashboard() {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth-token')?.value;
    if (!token) redirect('/login');

    const payload = await verifyToken(token);
    if (!payload) redirect('/login');

    return (
        <div className="min-h-screen p-8">
            <h1>ยินดีต้อนรับ, User ID: {payload.userId}</h1>
            <form action={logoutAction}>
                <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">
                    ออกจากระบบ
                </button>
            </form>
        </div>
    );
}