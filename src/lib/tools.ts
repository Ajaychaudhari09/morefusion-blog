export type ToolCategory =
  | 'calculator'
  | 'developer'
  | 'generator'
  | 'formatter'
  | 'converter'
  | 'seo'
  | 'writing'
  | 'productivity'
  | 'analysis';

export interface Tool {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  category: ToolCategory;
  tags: string[];
  icon: string;
  isTrending?: boolean;
  isNew?: boolean;
  difficulty?: 'Easy' | 'Intermediate' | 'Advanced';
  processingLocation?: 'local' | 'server';
  instructions?: string;
  explanation?: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const TOOLS_REGISTRY: Tool[] = [
  // CALCULATORS
  {
    slug: 'percentage-calculator',
    title: 'Percentage Calculator',
    description: 'Calculate percentages, increases, and decreases easily.',
    shortDescription: 'Free online percent math tool.',
    category: 'calculator',
    tags: ['math', 'utility'],
    icon: 'percent',
    difficulty: 'Easy',
    instructions: '1. Enter the value you want to calculate a percentage of.\n2. Enter the percentage amount.\n3. The result will update instantly as you type.',
    explanation: 'A percentage calculator helps you find the proportion of one number relative to another, usually expressed as a fraction of 100. It is essential for calculating discounts, interest rates, and statistical data.',
    seo: {
      title: 'Free Online Percentage Calculator | MoreFusion Tools',
      description: 'Quickly calculate percentages, growth, and discounts with our free tool.',
      keywords: ['percentage calculator', 'math tool', 'percent increase']
    }
  },
  {
    slug: 'age-calculator',
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days.',
    shortDescription: 'Find your exact age instantly.',
    category: 'calculator',
    tags: ['date', 'utility'],
    icon: 'cake',
    difficulty: 'Easy',
    instructions: '1. Select your date of birth from the calendar picker.\n2. The tool will calculate your age in years, months, and days.\n3. You can also see how many days are left until your next birthday.',
    explanation: 'The Age Calculator uses your birth date to determine the exact time elapsed until the current date. It accounts for leap years and different month lengths to ensure 100% accuracy.',
    seo: {
      title: 'Age Calculator - Find Your Exact Age | MoreFusion Tools',
      description: 'Calculate your age down to the day. Useful for documents and birthdays.',
      keywords: ['age calculator', 'birthday tool', 'calculate age']
    }
  },
  // DEVELOPER
  {
    slug: 'json-formatter',
    title: 'JSON Formatter',
    description: 'Prettify and validate your JSON data.',
    shortDescription: 'Clean and validate JSON code.',
    category: 'developer',
    tags: ['dev', 'json'],
    icon: 'fileJson',
    isTrending: true,
    difficulty: 'Intermediate',
    instructions: '1. Paste your raw JSON code into the editor.\n2. Click "Format" to prettify and validate.\n3. Copy the clean code or download it as a .json file.',
    explanation: 'A JSON Formatter takes unstructured JSON data and reformats it with consistent indentation, making it human-readable and easier to debug.',
    seo: {
      title: 'Online JSON Formatter & Validator | MoreFusion DevTools',
      description: 'Clean and format your JSON code with consistent indentation.',
      keywords: ['json formatter', 'json validator', 'beautify json']
    }
  },
  {
    slug: 'password-generator',
    title: 'Password Generator',
    description: 'Generate secure, random passwords.',
    shortDescription: 'Secure, random password maker.',
    category: 'developer',
    tags: ['security', 'dev'],
    icon: 'lockKeyhole',
    isTrending: true,
    difficulty: 'Easy',
    instructions: '1. Choose your desired password length.\n2. Select options for uppercase, numbers, and symbols.\n3. Click "Generate" and copy your secure password.',
    explanation: 'This generator uses cryptographically secure random numbers to create passwords that are nearly impossible to guess or brute-force, ensuring your online safety.',
    seo: {
      title: 'Secure Password Generator | MoreFusion Security',
      description: 'Create strong, unpredictable passwords to keep your accounts safe.',
      keywords: ['password generator', 'random password', 'secure password']
    }
  },
  {
    slug: 'uuid-generator',
    title: 'UUID Generator',
    description: 'Generate Version 4 UUIDs instantly.',
    shortDescription: 'Quick V4 UUID generator.',
    category: 'developer',
    tags: ['dev', 'utility'],
    icon: 'fingerprint',
    isNew: true,
    difficulty: 'Intermediate',
    instructions: '1. Click the "Generate" button to create a new UUID.\n2. Copy the generated UUID to your clipboard.\n3. You can generate multiple UUIDs at once by selecting the quantity.',
    explanation: 'UUID (Universally Unique Identifier) Version 4 is a randomly generated 128-bit number. It is virtually impossible to generate the same UUID twice, making it perfect for primary keys and unique identifiers in software.',
    seo: {
      title: 'V4 UUID Generator | MoreFusion DevTools',
      description: 'Generate high-entropy Version 4 UUIDs for your applications.',
      keywords: ['uuid generator', 'v4 uuid', 'guid generator']
    }
  },
  // RESUME
  {
    slug: 'resume-builder',
    title: 'Resume Builder',
    description: 'Create a professional resume in minutes.',
    shortDescription: 'ATS-friendly resume maker.',
    category: 'analysis',
    tags: ['career', 'jobs'],
    icon: 'fileUser',
    isTrending: true,
    difficulty: 'Advanced',
    processingLocation: 'local',
    instructions: '1. Enter your personal and contact details.\n2. Add your professional experience and education.\n3. Choose a template and download your resume.',
    explanation: 'Create a structured resume and export it as a PDF from your browser.',
    seo: {
      title: 'Free Resume Builder | MoreFusion Careers',
      description: 'Build a modern, ATS-friendly resume with our multi-step builder.',
      keywords: ['resume builder', 'cv maker', 'resume PDF']
    }
  },
  // UTILITY
  {
    slug: 'form-builder',
    title: 'Dynamic Form Builder',
    description: 'Generate HTML forms with custom fields.',
    shortDescription: 'Create HTML forms easily.',
    category: 'developer',
    tags: ['web', 'dev'],
    icon: 'listChecks',
    isNew: true,
    difficulty: 'Intermediate',
    seo: {
      title: 'Online Form Builder - HTML Generator | MoreFusion Tools',
      description: 'Create custom HTML forms with multiple field types and copy the code.',
      keywords: ['form builder', 'html form generator', 'web form']
    }
  },
  // CONVERTERS
  {
    slug: 'unit-converter',
    title: 'Universal Unit Converter',
    description: 'Convert between length, weight, temperature, and more.',
    shortDescription: 'All-in-one measurement converter.',
    category: 'converter',
    tags: ['utility', 'math'],
    icon: 'ruler',
    isTrending: true,
    difficulty: 'Easy',
    instructions: '1. Select the unit type (Length, Weight, etc.).\n2. Enter the value and select the "From" and "To" units.\n3. View the converted result instantly.',
    explanation: 'Unit conversion is the process of transforming a measurement from one set of units to another, maintaining the same physical quantity. This tool supports Metric, Imperial, and standard scientific units.',
    seo: {
      title: 'Universal Unit Converter Online | MoreFusion',
      description: 'Convert any unit of measurement instantly. Supports metric, imperial, and more.',
      keywords: ['unit converter', 'metric converter', 'measurement tool']
    }
  },
  {
    slug: 'color-converter',
    title: 'Color Format Converter',
    description: 'Convert colors between Hex, RGB, HSL, and CMYK.',
    shortDescription: 'Hex to RGB/HSL converter.',
    category: 'converter',
    tags: ['design', 'dev'],
    icon: 'palette',
    difficulty: 'Easy',
    seo: {
      title: 'Color Format Converter - HEX, RGB, HSL | MoreFusion',
      description: 'Easily convert color codes between formats. Perfect for web designers.',
      keywords: ['color converter', 'hex to rgb', 'hsl converter']
    }
  },
  {
    slug: 'base64-tool',
    title: 'Base64 Encoder/Decoder',
    description: 'Encode and decode strings and files to/from Base64.',
    shortDescription: 'Base64 string converter.',
    category: 'developer',
    tags: ['dev', 'security'],
    icon: 'code',
    difficulty: 'Intermediate',
    seo: {
      title: 'Online Base64 Encoder & Decoder | MoreFusion DevTools',
      description: 'Convert text or files to Base64 and back. Secure and fast.',
      keywords: ['base64 encoder', 'base64 decoder', 'base64 tool']
    }
  },
  // GENERATORS
  {
    slug: 'qr-code-generator',
    title: 'QR Code Generator',
    description: 'Create custom QR codes for URLs, text, or WiFi.',
    shortDescription: 'Custom QR code maker.',
    category: 'generator',
    tags: ['utility', 'marketing'],
    icon: 'qrCode',
    isTrending: true,
    difficulty: 'Easy',
    instructions: '1. Enter the URL, text, or data you want to encode into the QR code.\n2. Customize the colors and size if desired.\n3. Download the generated QR code as a high-quality PNG or SVG.',
    explanation: 'A Quick Response (QR) code is a type of matrix barcode that contains data for a locator, identifier, or tracker. Our generator creates standards-compliant codes readable by all modern smartphones.',
    seo: {
      title: 'Free QR Code Generator | MoreFusion Tools',
      description: 'Generate QR codes for free. Download high-quality images.',
      keywords: ['qr code generator', 'create qr code', 'free qr maker']
    }
  },
  {
    slug: 'lorem-ipsum-generator',
    title: 'Lorem Ipsum Generator',
    description: 'Generate placeholder text for your designs.',
    shortDescription: 'Placeholder text maker.',
    category: 'generator',
    tags: ['design', 'writing'],
    icon: 'textCursor',
    difficulty: 'Easy',
    instructions: '1. Select the number of paragraphs, words, or lists you need.\n2. Choose whether to start with the standard "Lorem ipsum..." text.\n3. Click "Generate" and copy the resulting text to your clipboard.',
    explanation: 'Lorem Ipsum is the industry standard dummy text used since the 1500s. It provides a natural-looking distribution of letters, making it ideal for layout and design testing without distracting content.',
    seo: {
      title: 'Lorem Ipsum Placeholder Text Generator | MoreFusion',
      description: 'Generate standard or custom filler text for your design mockups.',
      keywords: ['lorem ipsum', 'placeholder text', 'filler text generator']
    }
  },
  // FORMATTERS
  {
    slug: 'sql-formatter',
    title: 'SQL Query Formatter',
    description: 'Beautify and format your SQL queries.',
    shortDescription: 'Clean SQL code formatter.',
    category: 'formatter',
    tags: ['dev', 'database'],
    icon: 'database',
    difficulty: 'Intermediate',
    seo: {
      title: 'Online SQL Formatter & Beautifier | MoreFusion DevTools',
      description: 'Format your SQL queries for better readability. Supports multiple dialects.',
      keywords: ['sql formatter', 'beautify sql', 'sql query tool']
    }
  },
  // ANALYSIS
  {
    slug: 'word-counter',
    title: 'Word & Character Counter',
    description: 'Count words, characters, and reading time of your text.',
    shortDescription: 'Advanced text analysis tool.',
    category: 'analysis',
    tags: ['writing', 'seo'],
    icon: 'listOrdered',
    difficulty: 'Easy',
    instructions: '1. Paste your text into the input area.\n2. The tool will instantly display the number of words, characters, and sentences.\n3. View advanced stats like reading time and speaking time.',
    explanation: 'Text analysis helps you meet word count requirements for essays, social media posts, or SEO content. Knowing the estimated reading time also helps in optimizing user experience for blog readers.',
    seo: {
      title: 'Word Counter & Character Count Tool | MoreFusion',
      description: 'Analyze your text length, word count, and estimated reading time.',
      keywords: ['word counter', 'character counter', 'text analysis']
    }
  },
  {
    slug: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index (BMI) easily.',
    shortDescription: 'Body Mass Index tool.',
    category: 'calculator',
    tags: ['health', 'utility'],
    icon: 'heartPulse',
    difficulty: 'Easy',
    instructions: '1. Select your preferred unit system (Metric or Imperial).\n2. Enter your height and weight.\n3. The tool will calculate your BMI and show your health category.',
    explanation: 'Body Mass Index (BMI) is a value derived from the mass and height of a person. It is used as a broad screening tool to identify whether an individual is underweight, healthy weight, overweight, or obese.',
    seo: {
      title: 'Free Online BMI Calculator | MoreFusion Health',
      description: 'Find your BMI and health status based on height and weight.',
      keywords: ['bmi calculator', 'body mass index', 'health tool']
    }
  },
  // ADDING REMAINING TO REACH 25+
  {
    slug: 'discount-calculator',
    title: 'Discount Calculator',
    description: 'Calculate final price after discounts and taxes.',
    shortDescription: 'Shopping savings tool.',
    category: 'calculator',
    tags: ['utility', 'finance'],
    icon: 'badgePercent',
    difficulty: 'Easy',
    seo: {
      title: 'Online Discount Calculator | MoreFusion Utility',
      description: 'Quickly find out how much you save with discounts and coupons.',
      keywords: ['discount calculator', 'savings tool', 'price calculator']
    }
  },
  {
    slug: 'gst-calculator',
    title: 'GST/Tax Calculator',
    description: 'Calculate GST (Add/Remove) for any amount.',
    shortDescription: 'Tax calculation tool.',
    category: 'calculator',
    tags: ['finance', 'utility'],
    icon: 'receipt',
    difficulty: 'Easy',
    seo: {
      title: 'Online GST & Tax Calculator | MoreFusion Finance',
      description: 'Calculate inclusive and exclusive tax amounts instantly.',
      keywords: ['gst calculator', 'tax calculator', 'vat tool']
    }
  },
  {
    slug: 'jwt-debugger',
    title: 'JWT Debugger',
    description: 'Decode JSON Web Token headers and payloads; does not verify signatures.',
    shortDescription: 'JWT decoder & debugger.',
    category: 'developer',
    tags: ['dev', 'security'],
    icon: 'shieldCheck',
    difficulty: 'Advanced',
    seo: {
      title: 'JWT Decoder & Debugger | MoreFusion DevTools',
      description: 'Inspect JWT headers and payloads without authenticating the token.',
      keywords: ['jwt debugger', 'decode jwt', 'jwt tool']
    }
  },
  {
    slug: 'markdown-previewer',
    title: 'Markdown Live Preview',
    description: 'Write Markdown and see the rendered HTML in real-time.',
    shortDescription: 'Markdown editor with GFM preview.',
    category: 'writing',
    tags: ['dev', 'writing'],
    icon: 'fileCode',
    difficulty: 'Intermediate',
    seo: {
      title: 'Live Markdown Previewer & Editor | MoreFusion',
      description: 'Write markdown and see it rendered instantly. Great for docs.',
      keywords: ['markdown preview', 'md editor', 'online md tool']
    }
  },
  {
    slug: 'case-converter',
    title: 'Text Case Converter',
    description: 'Convert text between uppercase, lowercase, camelCase, snake_case.',
    shortDescription: 'Text casing utility.',
    category: 'formatter',
    tags: ['dev', 'writing'],
    icon: 'alphabetize',
    difficulty: 'Easy',
    seo: {
      title: 'Online Text Case Converter | MoreFusion Tools',
      description: 'Convert text to common case formats. Supports camelCase, snake_case, etc.',
      keywords: ['case converter', 'text casing', 'camelcase converter']
    }
  },
  {
    slug: 'binary-converter',
    title: 'Binary/Hex/Dec Converter',
    description: 'Convert numbers between Binary, Decimal, Hex, and Octal.',
    shortDescription: 'Number system converter.',
    category: 'converter',
    tags: ['dev', 'math'],
    icon: 'binary',
    difficulty: 'Intermediate',
    seo: {
      title: 'Binary, Decimal, Hex Converter | MoreFusion DevTools',
      description: 'Convert numbers across different systems instantly.',
      keywords: ['binary converter', 'hex converter', 'decimal converter']
    }
  },
  {
    slug: 'timestamp-converter',
    title: 'Unix Timestamp Converter',
    description: 'Convert Unix timestamps to human-readable dates and vice-versa.',
    shortDescription: 'Unix time tool.',
    category: 'converter',
    tags: ['dev', 'utility'],
    icon: 'clock',
    difficulty: 'Intermediate',
    seo: {
      title: 'Unix Timestamp Converter Online | MoreFusion DevTools',
      description: 'Convert epochs to dates and dates to epochs instantly.',
      keywords: ['unix timestamp', 'epoch converter', 'timestamp tool']
    }
  },
  {
    slug: 'shadow-generator',
    title: 'CSS Shadow Generator',
    description: 'Design beautiful CSS box-shadows visually.',
    shortDescription: 'Box shadow designer.',
    category: 'generator',
    tags: ['design', 'web'],
    icon: 'squareStack',
    difficulty: 'Easy',
    seo: {
      title: 'CSS Box Shadow Generator | MoreFusion Design',
      description: 'Create stunning box shadows for your web projects with ease.',
      keywords: ['shadow generator', 'css shadow', 'box-shadow tool']
    }
  },
  {
    slug: 'gradient-generator',
    title: 'CSS Gradient Generator',
    description: 'Create smooth CSS linear and radial gradients.',
    shortDescription: 'Gradient code maker.',
    category: 'generator',
    tags: ['design', 'web'],
    icon: 'paintbrush',
    difficulty: 'Easy',
    seo: {
      title: 'CSS Gradient Generator | MoreFusion Design',
      description: 'Design beautiful gradients and copy the CSS code instantly.',
      keywords: ['gradient generator', 'css gradient', 'linear gradient tool']
    }
  },
  {
    slug: 'hasher-tool',
    title: 'Hash Generator (MD5/SHA)',
    description: 'Generate secure hashes using MD5, SHA-1, SHA-256, etc.',
    shortDescription: 'Text hashing tool.',
    category: 'developer',
    tags: ['dev', 'security'],
    icon: 'hash',
    difficulty: 'Intermediate',
    seo: {
      title: 'Online Hash Generator - MD5, SHA256 | MoreFusion',
      description: 'Generate cryptographic hashes for your text data securely.',
      keywords: ['hash generator', 'md5 generator', 'sha256 tool']
    }
  },
  {
    slug: 'resume-analyzer',
    title: 'Resume Analyzer',
    description: 'Check your resume text for common sections, keywords, and contact details.',
    shortDescription: 'Rule-based resume feedback.',
    category: 'analysis',
    tags: ['career', 'jobs'],
    icon: 'fileSearch',
    isTrending: true,
    difficulty: 'Intermediate',
    processingLocation: 'local',
    seo: {
      title: 'Free Resume Analyzer | MoreFusion Careers',
      description: 'Get rule-based feedback on your resume structure and wording.',
      keywords: ['resume analyzer', 'ats checker', 'resume feedback']
    }
  },
  {
    slug: 'cover-letter-generator',
    title: 'Cover Letter Generator',
    description: 'Generate personalized cover letters for your job applications.',
    shortDescription: 'Draft a cover letter from your own details.',
    category: 'analysis',
    tags: ['career', 'jobs', 'writing'],
    icon: 'mailPlus',
    difficulty: 'Intermediate',
    processingLocation: 'local',
    seo: {
      title: 'Cover Letter Generator | MoreFusion Careers',
      description: 'Build a private, browser-based cover letter draft using a reusable template.',
      keywords: ['cover letter generator', 'cover letter template', 'job application']
    }
  },
  {
    slug: 'linkedin-bio-generator',
    title: 'LinkedIn Bio Generator',
    description: 'Create a professional LinkedIn summary that stands out.',
    shortDescription: 'LinkedIn profile enhancer.',
    category: 'analysis',
    tags: ['career', 'social'],
    icon: 'contact',
    difficulty: 'Easy',
    processingLocation: 'local',
    seo: {
      title: 'Free LinkedIn Bio Generator | MoreFusion Careers',
      description: 'Generate a professional LinkedIn bio to attract recruiters.',
      keywords: ['linkedin bio', 'profile summary', 'linkedin generator']
    }
  },
  {
    slug: 'loan-calculator',
    title: 'EMI & Loan Calculator',
    description: 'Calculate your monthly EMI and total interest for any loan.',
    shortDescription: 'Simple EMI calculator.',
    category: 'calculator',
    tags: ['finance', 'utility'],
    icon: 'banknote',
    difficulty: 'Easy',
    seo: {
      title: 'Online EMI & Loan Calculator | MoreFusion Finance',
      description: 'Plan your finances with our easy-to-use loan calculator.',
      keywords: ['loan calculator', 'emi calculator', 'finance tool']
    }
  },
  {
    slug: 'cgpa-calculator',
    title: 'CGPA to Percentage Converter',
    description: 'Convert your CGPA to percentage based on university standards.',
    shortDescription: 'University grade converter.',
    category: 'calculator',
    tags: ['education', 'utility'],
    icon: 'graduationCap',
    difficulty: 'Easy',
    seo: {
      title: 'CGPA to Percentage Converter | MoreFusion Education',
      description: 'Quickly convert your CGPA to percentage for applications.',
      keywords: ['cgpa converter', 'percentage converter', 'grade tool']
    }
  },
  {
    slug: 'time-calculator',
    title: 'Time Duration Calculator',
    description: 'Add or subtract time durations (hours, minutes, seconds).',
    shortDescription: 'Calculate time differences easily.',
    category: 'calculator',
    tags: ['utility', 'time', 'productivity'],
    icon: 'timer',
    difficulty: 'Easy',
    seo: {
      title: 'Free Online Time Duration Calculator | MoreFusion',
      description: 'Add or subtract multiple time durations. Perfect for work logs and tracking.',
      keywords: ['time calculator', 'add time', 'duration calculator']
    }
  },
  {
    slug: 'notes-app',
    title: 'Private Quick Notes',
    description: 'A simple, private note-taking app that stays in your browser.',
    shortDescription: 'Local browser-based notes.',
    category: 'productivity',
    tags: ['utility', 'productivity', 'writing'],
    icon: 'stickyNote',
    isNew: true,
    difficulty: 'Easy',
    seo: {
      title: 'Private Online Notes App | MoreFusion Productivity',
      description: 'Safe and private note-taking tool that stores data locally in your browser.',
      keywords: ['notes app', 'online notes', 'private notepad']
    }
  },
  {
    slug: 'url-encoder', title: 'URL Encoder & Decoder', description: 'Percent-encode or decode an individual URL component and form data.',
    shortDescription: 'Encode query values and decode URL components.', category: 'converter', tags: ['dev','url','encoding'],
    icon: 'link', difficulty: 'Easy', isNew: true,
    instructions: '1. Choose Encode or Decode.\n2. Paste one URL component.\n3. Copy the result; enable form-style spaces only when needed.',
    seo: {title:'URL Encoder and Decoder | MoreFusion', description:'Encode and decode URL components, Unicode text, and query values in your browser.', keywords:['url encoder','url decoder','percent encoding']}
  },
  {
    slug: 'contrast-checker', title: 'Color Contrast Checker', description:'Calculate the WCAG contrast ratio of two opaque colors.',
    shortDescription:'Test text contrast against WCAG AA and AAA thresholds.', category:'developer', tags:['design','accessibility','color'],
    icon:'contrast', difficulty:'Easy', isNew:true,
    instructions:'1. Enter foreground and background HEX colors.\n2. Check the ratio and AA or AAA thresholds.\n3. Swap colors or try new values.',
    seo:{title:'WCAG Color Contrast Checker | MoreFusion',description:'Check color contrast ratios for normal and large text with WCAG AA and AAA thresholds.',keywords:['contrast checker','wcag contrast','accessibility']}
  }
];

// TOOLS_BY_CATEGORY — only includes categories that have actual tools
export const TOOLS_BY_CATEGORY: Record<string, Tool[]> = {
  calculator: TOOLS_REGISTRY.filter(t => t.category === 'calculator'),
  developer: TOOLS_REGISTRY.filter(t => t.category === 'developer'),
  generator: TOOLS_REGISTRY.filter(t => t.category === 'generator'),
  formatter: TOOLS_REGISTRY.filter(t => t.category === 'formatter'),
  converter: TOOLS_REGISTRY.filter(t => t.category === 'converter'),
  seo: TOOLS_REGISTRY.filter(t => t.category === 'seo'),
  writing: TOOLS_REGISTRY.filter(t => t.category === 'writing'),
  productivity: TOOLS_REGISTRY.filter(t => t.category === 'productivity'),
  analysis: TOOLS_REGISTRY.filter(t => t.category === 'analysis'),
};

export function getToolBySlug(slug: string) {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug);
}
