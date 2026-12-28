import { NextRequest, NextResponse } from 'next/server';
import { customerRegister } from '@/lib/shopify-customer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, password, phone, address } = body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 });
    }

    if (!password || typeof password !== 'string' || password.length < 5) {
      return NextResponse.json({ error: 'Password must be at least 5 characters long.' }, { status: 400 });
    }

    const { customer } = await customerRegister({
      firstName,
      lastName,
      email,
      password,
      phone,
      address
    });

    // Do not auto-sign in after account creation; user should sign in via the login section
    const response = NextResponse.json({
      success: true,
      customer: {
        id: customer.id,
        email: customer.email,
        firstName: customer.firstName,
        lastName: customer.lastName
      }
    });

    return response;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not complete registration.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

