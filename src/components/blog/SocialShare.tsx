'use client';

import React, { useState, useEffect } from 'react';
import { Icons } from '@/lib/icons';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface SocialShareProps {
  title: string;
  url?: string;
}

export function SocialShare({ title, url }: SocialShareProps) {
  const [currentUrl, setCurrentUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(url || window.location.href);
  }, [url]);

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(currentUrl); } catch { toast.error("Clipboard unavailable."); return; }
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = [
    {
      name: 'X (Twitter)',
      icon: Icons.twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(currentUrl)}`,
      color: 'hover:bg-black hover:text-white',
    },
    {
      name: 'LinkedIn',
      icon: Icons.linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      color: 'hover:bg-[#0077b5] hover:text-white',
    },
    {
      name: 'Facebook',
      icon: Icons.facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      color: 'hover:bg-[#1877f2] hover:text-white',
    }
  ];

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Share Article</p>
      <div className="flex lg:flex-col gap-2">
        {shareLinks.map((link) => (
          <Button
            key={link.name}
            variant="outline"
            size="icon"
            className={`w-10 h-10 rounded-xl border-slate-200 transition-all duration-300 ${link.color}`}
            onClick={() => window.open(link.href, '_blank', 'width=600,height=400')}
            title={`Share on ${link.name}`} aria-label={`Share on ${link.name}`}
          >
            <link.icon className="w-4 h-4" />
          </Button>
        ))}
        <Button
          variant="outline"
          size="icon"
          className="w-10 h-10 rounded-xl border-slate-200 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
          onClick={handleCopy}
          title="Copy Link" aria-label="Copy article link"
        >
          {copied ? <Icons.check className="w-4 h-4 text-green-600" /> : <Icons.copy className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
