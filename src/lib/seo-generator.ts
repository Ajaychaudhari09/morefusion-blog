import type { Tool } from "./tools";

const examples: Record<string, [string, string]> = {
  "percentage-calculator": ["25% of 200 = 50.", "Use the appropriate mode for percentage, change or comparison."],
  "age-calculator": ["Compare a birth date with today's date.", "Calendar age depends on the selected dates, not a fixed 365-day year."],
  "json-formatter": ['Try {"name":"MoreFusion","active":true}.', "JSON syntax is checked; an application-specific schema is not."],
  "password-generator": ["Generate a long password using a varied character set.", "Use a unique password for each account; do not share generated passwords."],
  "uuid-generator": ["Generate a version 4 UUID for a test record.", "UUIDs are identifiers, not passwords or authorization tokens."],
  "resume-builder": ["Enter your own education, skills and work history, then preview.", "Review all information before exporting; the template does not verify credentials."],
  "form-builder": ["Add a name field and an email field, then export HTML.", "The export is a markup template; connect a backend for submissions and validate on the server."],
  "unit-converter": ["1 kilometre = 1000 metres.", "Select the measurement category and units before interpreting the result."],
  "color-converter": ["#ffffff represents white, RGB 255, 255, 255.", "Use supported color formats; contrast and transparency are separate concerns."],
  "base64-tool": ["hello encodes to aGVsbG8=.", "Base64 is not encryption. File operations have size limits."],
  "qr-code-generator": ["Encode https://morefusion.in and scan the output.", "Test the QR code with a real camera before printing or sharing."],
  "lorem-ipsum-generator": ["Generate placeholder paragraphs for a page mockup.", "Replace placeholder text with reviewed content before publishing."],
  "sql-formatter": ["Try select id,name from users where id=1.", "Formatting is not SQL syntax validation or execution. Test dialect-specific queries separately."],
  "word-counter": ["Hello world contains two words.", "Counting rules differ for punctuation, scripts and compound words."],
  "bmi-calculator": ["70 kg at 1.75 m is approximately 22.86 kg/m².", "Adult BMI is a screening measure, not an individual health diagnosis."],
  "discount-calculator": ["15% off ₹100 gives ₹85.", "Taxes or additional fees may change checkout totals."],
  "gst-calculator": ["18% tax on ₹100 exclusive of GST gives ₹118.", "Confirm the applicable tax rate and rounding for the transaction."],
  "jwt-debugger": ["Inspect the header and payload of a non-sensitive test JWT.", "Decoding does not verify a signature, expiry, issuer or authorization."],
  "markdown-previewer": ["Try **bold** and a fenced code block.", "Raw HTML and remote images are disabled in the preview."],
  "case-converter": ["Convert Hello World to lowercase or uppercase.", "Word segmentation and case rules differ across languages."],
  "binary-converter": ["Decimal 42 = binary 101010 = hexadecimal 2A.", "Select the correct input radix; invalid digits are rejected."],
  "timestamp-converter": ["Unix 0 seconds = 1970-01-01 00:00 UTC.", "Choose seconds or milliseconds explicitly for ambiguous values."],
  "shadow-generator": ["Preview a subtle shadow, then copy its CSS.", "Test the shadow against the actual background and target browsers."],
  "gradient-generator": ["Choose two colors and preview a CSS gradient.", "Check text contrast across the whole gradient."],
  "hasher-tool": ["The MD5 checksum of hello is 5d41402abc4b2a76b9719d911017c592.", "MD5 is a legacy checksum, not suitable for password storage."],
  "resume-analyzer": ["Compare your resume text with a role description.", "Heuristic feedback is not a verified ATS score or hiring prediction."],
  "cover-letter-generator": ["Provide your name, company, target role and real skills.", "A template is a draft; verify every claim and personalize it."],
  "linkedin-bio-generator": ["Add your real role and skills to draft an introduction.", "Review the draft for accuracy; do not invent experience or results."],
  "loan-calculator": ["₹100,000 at 10% annually for 12 months gives EMI of about ₹8,791.59.", "Fixed-rate estimates exclude lender fees and variable rates."],
  "cgpa-calculator": ["On a linear 10-point scale, 8 converts to 80%.", "Use the conversion formula required by your institution."],
  "time-calculator": ["Add or compare durations using the available modes.", "Time durations and calendar time zones are not always interchangeable."],
  "notes-app": ["Create a test note and reopen it in the same browser.", "Notes remain in browser storage; they are not encrypted or synced by this tool."],
  "url-encoder": ["C++ becomes C%2B%2B when encoded as a component.", "Encode individual values, not entire URLs. Form-style spaces may be represented by +."],
  "contrast-checker": ["Black on white has a 21:1 contrast ratio.", "WCAG checks apply to opaque color pairs; evaluate the entire real interface too."],
};

export function generateSEOContent(tool: Tool) {
  const [example, limitation] = examples[tool.slug] ?? [tool.description, "Review the output before relying on it."];
  return {
    intro: tool.shortDescription,
    howItWorks: tool.description,
    example,
    faqs: [
      { q: "What should I check before using the result?", a: limitation },
      { q: "Where is this tool processed?", a: tool.processingLocation === "server" ? "This tool uses server processing." : "The tool's calculation or transformation runs in your browser. Avoid entering confidential data on a shared device." },
    ],
  };
}
