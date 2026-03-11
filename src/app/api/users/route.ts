/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextRequest, NextResponse } from 'next/server';

const mockUsers = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        status: 'Active',
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'User',
        status: 'Active',
    },
    {
        id: '3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'User',
        status: 'Active',
    },
    {
        id: '4',
        name: 'Alice Williams',
        email: 'alice@example.com',
        role: 'Manager',
        status: 'Inactive',
    },
    {
        id: '5',
        name: 'Charlie Brown',
        email: 'charlie@example.com',
        role: 'User',
        status: 'Active',
    },
];

export async function GET(request: NextRequest) {
    try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        return NextResponse.json(
            {
                success: true,
                data: mockUsers,
            },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to fetch users',
            },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, role, status } = body;

        const newUser = {
            id: String(mockUsers.length + 1),
            name,
            email,
            role: role || 'User',
            status: status || 'Active',
        };

        mockUsers.push(newUser);

        return NextResponse.json(
            {
                success: true,
                data: newUser,
                message: 'User created successfully',
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to create user',
            },
            { status: 500 }
        );
    }
}
