import { NextRequest, NextResponse } from 'next/server';
import { sanitize, validateEmail, validateLength, checkRateLimit } from "@/lib/security";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        
        // 1. Basic payload validation
        if (!body || typeof body !== 'object') {
            return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
        }

        const { email, message } = body as {
            email?: string;
            message?: string;
        };

        // 2. Email validation
        if (!email || !validateEmail(email)) {
            return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
        }

        // 3. Message validation
        if (!message || !validateLength(message, 1, 5000)) {
            return NextResponse.json({ error: 'A message is required (max 5000 chars)' }, { status: 400 });
        }

        // 4. Rate limiting check
        const isRateLimited = !await checkRateLimit(email);
        if (isRateLimited) {
            return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
        }

        // 5. Sanitization
        const cleanEmail = sanitize(email.trim().toLowerCase());
        const cleanMessage = sanitize(message.trim());

        // 6. Processing
        console.log('Contact message received:', { email: cleanEmail, messageLength: cleanMessage.length });

        return NextResponse.json({ message: "Message sent successfully!" }, { status: 201 });
    } catch (error) {
        console.error('Failed to process contact message:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
