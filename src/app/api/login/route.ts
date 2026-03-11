/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        if (email === 'admin@example.com' && password === '123456') {
            // Mock JWT token
            const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwiZW1haWwiOiJhZG1pbkBleGFtcGxlLmNvbSIsIm5hbWUiOiJBZG1pbiBVc2VyIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

            return NextResponse.json(
                {
                    success: true,
                    token: mockToken,
                    user: {
                        id: '1',
                        email: 'admin@example.com',
                        name: 'Admin User',
                        role: 'admin',
                    },
                },
                { status: 200 }
            );
        }

        // Invalid credentials
        return NextResponse.json(
            {
                success: false,
                message: 'Invalid email or password',
            },
            { status: 401 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: 'An error occurred during login',
            },
            { status: 500 }
        );
    }
}
