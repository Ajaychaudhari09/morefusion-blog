"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        
        // Spam protection
        if (formData.honeypot) {
            setSubmitted(true);
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    message: `Subject: ${formData.subject}\n\nName: ${formData.name}\n\n${formData.message}`,
                }),
            });

            if (res.ok) {
                setSubmitted(true);
                setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
                setTimeout(() => setSubmitted(false), 6000);
            } else {
                const data = await res.json().catch(() => ({}));
                setError(data.error || 'Failed to send your message. Please try again or email us directly.');
            }
        } catch {
            setError('Connection error. Please check your internet connection and try again, or email us at newsletter@morefusion.in');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    return (
        <main className="min-h-screen pt-40 pb-24 px-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 animate-morph" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] -z-10 animate-morph [animation-delay:2s]" />

            <div className="max-w-6xl mx-auto">
                <header className="text-center mb-20 space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
                        <MessageSquare className="w-4 h-4" /> Get In Touch
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
                        Let's Start a <span className="text-primary">Conversation</span>
                    </h1>
                    <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
                        Have questions about our tools or want to discuss a project? We're here to help you build the future.
                    </p>
                </header>

                <div className="grid lg:grid-cols-5 gap-8 items-start">
                    {/* Contact Sidebar */}
                    <div className="lg:col-span-2 space-y-6">
                        <GlassCard className="p-8 group hover:border-primary/30 transition-colors">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black uppercase tracking-widest text-text-tertiary mb-1">Email Us</h3>
                                    <p className="text-lg font-bold text-slate-900">newsletter@morefusion.in</p>
                                </div>
                            </div>
                        </GlassCard>
                        <GlassCard className="p-8 space-y-6">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-secondary">
                                    <Icons.clock className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black uppercase tracking-widest text-text-tertiary mb-1">Response Time</h3>
                                    <p className="text-lg font-bold text-slate-900">24-48 Hours</p>
                                </div>
                            </div>
                            <div className="pt-6 border-t border-slate-100">
                                <p className="text-sm text-text-secondary font-medium leading-relaxed">
                                    Our support team is active Monday through Friday. All inquiries, tool requests, and bug reports will be processed by our engineering queue in the order received.
                                </p>
                            </div>
                        </GlassCard>
                    </div>

                    {/* Contact Form */}
                    <GlassCard className="lg:col-span-3 p-10 md:p-16">
                        {submitted ? (
                            <div className="text-center py-12 space-y-6">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 animate-bounce">
                                    <Send className="w-10 h-10" />
                                </div>
                                <h2 className="text-3xl font-black tracking-tighter">Message Received!</h2>
                                <p className="text-lg text-text-secondary font-medium">
                                    Thank you for reaching out. We've received your inquiry and will be in touch shortly.
                                </p>
                                <button 
                                    onClick={() => setSubmitted(false)}
                                    className="text-primary font-bold hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="hidden" aria-hidden="true">
                                    <Input
                                        id="honeypot"
                                        value={formData.honeypot}
                                        onChange={handleChange}
                                        tabIndex={-1}
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Full Name</label>
                                        <Input
                                            id="name"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="bg-white/50 border-slate-100 focus:border-primary/50 rounded-2xl h-14"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Email Address</label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="bg-white/50 border-slate-100 focus:border-primary/50 rounded-2xl h-14"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="subject" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Subject</label>
                                    <Input
                                        id="subject"
                                        placeholder="How can we help?"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="bg-white/50 border-slate-100 focus:border-primary/50 rounded-2xl h-14"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="message" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Message</label>
                                    <Textarea
                                        id="message"
                                        placeholder="Tell us about your project or inquiry..."
                                        className="bg-white/50 border-slate-100 focus:border-primary/50 rounded-[2rem] min-h-[200px] p-6"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* Error state banner */}
                                {error && (
                                    <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm font-medium flex items-start gap-3">
                                        <Icons.alertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                        <span>{error}</span>
                                    </div>
                                )}
                                <LiquidButton type="submit" disabled={isSubmitting} className="w-full h-16 rounded-2xl text-lg tracking-tight">
                                    {isSubmitting ? (
                                        'TRANSMITTING...'
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5 mr-2" />
                                            SEND MESSAGE
                                        </>
                                    )}
                                </LiquidButton>
                            </form>
                        )}
                    </GlassCard>
                </div>
            </div>
        </main>
    );
}
