'use client';

import React, { useState, useEffect } from 'react';
import { Icons } from '@/lib/icons';

import { toast } from 'sonner';

interface SocialShareProps {
  title: string;
  url?: string;
}

export function SocialShare({ title, url }: SocialShareProps) {
  const [currentUrl, setCurrentUrl] = useState(url || '');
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
    <div className="article-share" role="group" aria-label="Share article">
        {shareLinks.map((link) => (
          <button
            type="button"
            key={link.name}
            className="article-icon-button"
            onClick={() => window.open(link.href, '_blank', 'noopener,noreferrer,width=600,height=400')}
            title={`Share on ${link.name}`} aria-label={`Share on ${link.name}`}
          >
            <link.icon className="w-4 h-4" />
          </button>
        ))}
        <button
          type="button"
          className="article-icon-button"
          onClick={handleCopy}
          title="Copy Link" aria-label="Copy article link"
        >
          {copied ? <Icons.check className="w-4 h-4 text-green-600" /> : <Icons.copy className="w-4 h-4" />}
        </button>
    </div>
  );
}
