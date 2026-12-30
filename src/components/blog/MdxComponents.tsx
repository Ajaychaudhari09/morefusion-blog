import React from 'react';
import { Icons } from '@/lib/icons';

// Sanitize any image src that is an absolute local path (file:/// or C:\...) to a fallback
function sanitizeImgSrc(src?: string): string | undefined {
  if (!src) return undefined;
  // Block any absolute file system paths or file:// URLs
  if (src.startsWith('file:///') || /^[A-Za-z]:\\/.test(src) || src.startsWith('/Users/') || src.startsWith('C:/')) {
    return undefined; // will trigger fallback rendering
  }
  return src;
}

export const mdxComponents = {
  h1: (props: React.ComponentProps<"h2">) => <h2 {...props} />,
  h2: (props: any) => (
    <h2 {...props} className="text-3xl md:text-4xl font-black mt-16 mb-8 tracking-tight text-slate-900 border-l-4 border-primary pl-6 py-1" />
  ),
  h3: (props: any) => (
    <h3 {...props} className="text-2xl md:text-3xl font-black mt-12 mb-6 tracking-tight text-slate-800" />
  ),
  p: (props: any) => (
    <p {...props} className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 font-medium" />
  ),
  ul: (props: any) => (
    <ul {...props} className="space-y-4 mb-10 list-none" />
  ),
  li: (props: any) => (
    <li className="flex items-start gap-3 text-lg text-slate-700">
      <div className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-primary" />
      <span className="font-medium">{props.children}</span>
    </li>
  ),
  blockquote: (props: any) => (
    <div className="my-8 md:my-12 p-6 md:p-10 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-6 md:p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icons.quote className="w-16 h-16 md:w-24 md:h-24" />
      </div>
      <blockquote {...props} className="relative z-10 text-lg md:text-2xl font-bold italic text-slate-800 leading-relaxed" />
    </div>
  ),
  // Override img to sanitize absolute/local file paths which crash next/image
  img: (props: any) => {
    const safeSrc = sanitizeImgSrc(props.src);
    if (!safeSrc) {
      // Render a placeholder instead of crashing
      return (
        <span className="my-8 w-full aspect-video rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 text-sm font-medium border border-slate-200">
          <span>Image not available</span>
        </span>
      );
    }
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...props}
        src={safeSrc}
        alt={props.alt || ''}
        width={props.width || 1600}
        height={props.height || 900}
        loading="lazy"
        decoding="async"
        className="w-full h-auto rounded-2xl my-8 object-cover shadow-lg"
      />
    );
  },
  table: (props: any) => (
    <div className="my-8 w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
      <table {...props} className="w-full text-left text-sm border-collapse" />
    </div>
  ),
  th: (props: any) => (
    <th {...props} className="bg-slate-100 px-4 py-3 font-black text-slate-800 text-xs uppercase tracking-wider border-b border-slate-200" />
  ),
  td: (props: any) => (
    <td {...props} className="px-4 py-3 text-slate-700 border-b border-slate-100 font-medium" />
  ),
  pre: (props: any) => (
    <div className="my-6 w-full overflow-x-auto rounded-2xl bg-slate-950 p-4 text-slate-100 border border-slate-800 text-xs sm:text-sm font-mono shadow-md">
      <pre {...props} className="overflow-x-auto p-0 m-0" />
    </div>
  ),
  // Custom Callouts
  Note: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 md:my-10 p-5 md:p-8 bg-blue-50/50 rounded-3xl border border-blue-100 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start shadow-sm shadow-blue-100/50">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
        <Icons.info className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <div>
        <p className="text-xs font-black text-blue-900 uppercase tracking-widest mb-1">Note</p>
        <div className="text-blue-800 text-sm md:text-base font-medium leading-relaxed">{children}</div>
      </div>
    </div>
  ),
  ProTip: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 md:my-10 p-5 md:p-8 bg-amber-50/50 rounded-3xl border border-amber-100 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start shadow-sm shadow-amber-100/50">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
        <Icons.zap className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <div>
        <p className="text-xs font-black text-amber-900 uppercase tracking-widest mb-1">Pro Tip</p>
        <div className="text-amber-800 text-sm md:text-base font-medium leading-relaxed">{children}</div>
      </div>
    </div>
  ),
  KeyTakeaway: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 md:my-10 p-5 md:p-8 bg-green-50/50 rounded-3xl border border-green-100 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start shadow-sm shadow-green-100/50">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
        <Icons.checkCircle className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <div>
        <p className="text-xs font-black text-green-900 uppercase tracking-widest mb-1">Key Takeaway</p>
        <div className="text-green-800 text-sm md:text-base font-medium leading-relaxed">{children}</div>
      </div>
    </div>
  ),
};
