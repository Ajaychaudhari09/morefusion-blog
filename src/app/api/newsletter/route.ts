import { NextResponse } from "next/server";
import { sanitize, validateEmail, checkRateLimit } from "@/lib/security";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Basic payload validation
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { email } = body;

    // 2. Email validation
    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // 3. Rate limiting check
    const isRateLimited = !await checkRateLimit(email);
    if (isRateLimited) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    // 4. Sanitization
    const cleanEmail = sanitize(email.trim().toLowerCase());

    // 5. Processing (Mocked for newsletter@morefusion.in)
    console.log(`[Newsletter] New subscription request for: ${cleanEmail}`);
    
    // In a real scenario, integrate with MailerLite, ConvertKit, etc.
    // Example: sendEmailToAdmin('newsletter@morefusion.in', cleanEmail);

    // Simulate small delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      { message: "Successfully subscribed to the newsletter!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
