/**
 * MoreFusion Core Tool Calculations & Utilities Engine
 * Pure functions with zero side-effects, strict typing, and full edge-case protection.
 */

// ==========================================
// 1. LOAN / EMI CALCULATOR
// ==========================================
export interface LoanCalculationInput {
  principal: number;
  annualInterestRate: number; // percentage, e.g. 7.5 for 7.5%
  termMonths: number;
}

export interface LoanCalculationResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  monthlyRate: number;
  termMonths: number;
  formattedEmi: string;
  formattedTotalInterest: string;
  formattedTotalPayment: string;
}

export function calculateLoanEmi(input: LoanCalculationInput): LoanCalculationResult | null {
  const { principal, annualInterestRate, termMonths } = input;

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualInterestRate) ||
    !Number.isInteger(termMonths) ||
    termMonths > 1200 ||
    annualInterestRate > 1000 ||
    principal <= 0 ||
    termMonths <= 0 ||
    annualInterestRate < 0
  ) {
    return null;
  }

  // Edge case: 0% interest loan
  if (annualInterestRate === 0) {
    const emi = principal / termMonths;
    const totalPayment = principal;
    const totalInterest = 0;
    return {
      emi: Number(emi.toFixed(2)),
      totalInterest: 0,
      totalPayment: Number(totalPayment.toFixed(2)),
      monthlyRate: 0,
      termMonths,
      formattedEmi: emi.toFixed(2),
      formattedTotalInterest: "0.00",
      formattedTotalPayment: totalPayment.toFixed(2),
    };
  }

  const r = annualInterestRate / (12 * 100);
  const n = termMonths;
  const denominator = -Math.expm1(-n * Math.log1p(r));
  const emi = principal * (r / denominator);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;
  if (![emi, totalPayment, totalInterest].every(Number.isFinite)) return null;

  return {
    emi: Number(emi.toFixed(2)),
    totalInterest: Number(totalInterest.toFixed(2)),
    totalPayment: Number(totalPayment.toFixed(2)),
    monthlyRate: r,
    termMonths,
    formattedEmi: emi.toFixed(2),
    formattedTotalInterest: totalInterest.toFixed(2),
    formattedTotalPayment: totalPayment.toFixed(2),
  };
}

// ==========================================
// 2. BINARY / NUMBER SYSTEM CONVERTER
// ==========================================
export type NumberRadix = "binary" | "octal" | "decimal" | "hex";

export interface NumberConversionResult {
  binary: string;
  octal: string;
  decimal: string;
  hex: string;
}

export function convertNumberSystem(
  rawInput: string,
  fromRadix: NumberRadix
): NumberConversionResult | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  let decimalBigInt: bigint;

  try {
    switch (fromRadix) {
      case "binary": {
        if (!/^[01]+$/.test(trimmed)) return null;
        decimalBigInt = BigInt(`0b${trimmed}`);
        break;
      }
      case "octal": {
        if (!/^[0-7]+$/.test(trimmed)) return null;
        decimalBigInt = BigInt(`0o${trimmed}`);
        break;
      }
      case "decimal": {
        if (!/^[0-9]+$/.test(trimmed)) return null;
        decimalBigInt = BigInt(trimmed);
        break;
      }
      case "hex": {
        if (!/^[0-9a-fA-F]+$/.test(trimmed)) return null;
        decimalBigInt = BigInt(`0x${trimmed}`);
        break;
      }
      default:
        return null;
    }

    return {
      binary: decimalBigInt.toString(2),
      octal: decimalBigInt.toString(8),
      decimal: decimalBigInt.toString(10),
      hex: decimalBigInt.toString(16).toUpperCase(),
    };
  } catch {
    return null;
  }
}

// ==========================================
// 3. BMI CALCULATOR
// ==========================================
export type BmiUnitSystem = "metric" | "imperial";

export interface BmiResult {
  bmi: number;
  category: "Underweight" | "Normal weight" | "Overweight" | "Obese";
  colorClass: string;
  healthyWeightMinKg: number;
  healthyWeightMaxKg: number;
}

export function calculateBmi(
  weightKg: number,
  heightCm: number
): BmiResult | null {
  if (
    Number.isNaN(weightKg) ||
    Number.isNaN(heightCm) ||
    weightKg <= 0 ||
    heightCm <= 0 ||
    weightKg > 600 ||
    heightCm > 300
  ) {
    return null;
  }

  const heightM = heightCm / 100;
  const rawBmi = weightKg / (heightM * heightM);
  const bmi = Number(rawBmi.toFixed(1));

  let category: BmiResult["category"] = "Normal weight";
  let colorClass = "text-emerald-600";

  if (bmi < 18.5) {
    category = "Underweight";
    colorClass = "text-blue-600";
  } else if (bmi < 25) {
    category = "Normal weight";
    colorClass = "text-emerald-600";
  } else if (bmi < 30) {
    category = "Overweight";
    colorClass = "text-amber-600";
  } else {
    category = "Obese";
    colorClass = "text-rose-600";
  }

  const healthyWeightMinKg = Number((18.5 * heightM * heightM).toFixed(1));
  const healthyWeightMaxKg = Number((24.9 * heightM * heightM).toFixed(1));

  return {
    bmi,
    category,
    colorClass,
    healthyWeightMinKg,
    healthyWeightMaxKg,
  };
}

export function imperialToMetric(
  weightLbs: number,
  heightFeet: number,
  heightInches: number
): { weightKg: number; heightCm: number } | null {
  if (weightLbs <= 0 || (heightFeet <= 0 && heightInches <= 0)) return null;
  const totalInches = heightFeet * 12 + heightInches;
  const heightCm = totalInches * 2.54;
  const weightKg = weightLbs * 0.45359237;
  return { weightKg, heightCm };
}

// ==========================================
// 4. GST CALCULATOR
// ==========================================
export type GstMode = "add" | "remove";

export interface GstCalculationResult {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  gstRate: number;
  formattedBaseAmount: string;
  formattedGstAmount: string;
  formattedTotalAmount: string;
  formattedCgst: string;
  formattedSgst: string;
  formattedIgst: string;
}

export function calculateGst(
  amount: number,
  gstRate: number,
  mode: GstMode
): GstCalculationResult | null {
  if (
    Number.isNaN(amount) ||
    Number.isNaN(gstRate) ||
    amount <= 0 ||
    gstRate < 0
  ) {
    return null;
  }

  let baseAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === "add") {
    baseAmount = amount;
    gstAmount = (amount * gstRate) / 100;
    totalAmount = baseAmount + gstAmount;
  } else {
    totalAmount = amount;
    baseAmount = amount / (1 + gstRate / 100);
    gstAmount = totalAmount - baseAmount;
  }

  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;
  const igst = gstAmount;

  return {
    baseAmount: Number(baseAmount.toFixed(2)),
    gstAmount: Number(gstAmount.toFixed(2)),
    totalAmount: Number(totalAmount.toFixed(2)),
    cgst: Number(cgst.toFixed(2)),
    sgst: Number(sgst.toFixed(2)),
    igst: Number(igst.toFixed(2)),
    gstRate,
    formattedBaseAmount: baseAmount.toFixed(2),
    formattedGstAmount: gstAmount.toFixed(2),
    formattedTotalAmount: totalAmount.toFixed(2),
    formattedCgst: cgst.toFixed(2),
    formattedSgst: sgst.toFixed(2),
    formattedIgst: igst.toFixed(2),
  };
}

// ==========================================
// 5. TIMESTAMP CONVERTER
// ==========================================
export interface TimestampDetails {
  seconds: number;
  milliseconds: number;
  utcDateString: string;
  localDateString: string;
  isoString: string;
  relativeTime: string;
}

export type TimestampUnit = "auto" | "seconds" | "milliseconds";

export function parseTimestampToDetails(raw: string | number, unit: TimestampUnit = "auto"): TimestampDetails | null {
  if (typeof raw === "string" && !raw.trim()) return null;
  const num = typeof raw === "string" ? Number(raw.trim()) : raw;
  if (Number.isNaN(num) || !Number.isFinite(num)) return null;

  // Determine if seconds (<= 10 digits) or milliseconds (> 10 digits)
  const isMs = unit === "milliseconds" || (unit === "auto" && Math.abs(num) > 9999999999);
  const ms = isMs ? num : num * 1000;
  const date = new Date(ms);

  if (Number.isNaN(date.getTime())) return null;

  const nowMs = Date.now();
  const diffSec = Math.round((nowMs - ms) / 1000);
  let relativeTime = "";
  if (Math.abs(diffSec) < 60) {
    relativeTime = diffSec >= 0 ? `${diffSec}s ago` : `in ${Math.abs(diffSec)}s`;
  } else if (Math.abs(diffSec) < 3600) {
    const mins = Math.round(diffSec / 60);
    relativeTime = mins >= 0 ? `${mins}m ago` : `in ${Math.abs(mins)}m`;
  } else if (Math.abs(diffSec) < 86400) {
    const hrs = Math.round(diffSec / 3600);
    relativeTime = hrs >= 0 ? `${hrs}h ago` : `in ${Math.abs(hrs)}h`;
  } else {
    const days = Math.round(diffSec / 86400);
    relativeTime = days >= 0 ? `${days}d ago` : `in ${Math.abs(days)}d`;
  }

  return {
    seconds: Math.floor(ms / 1000),
    milliseconds: date.getTime(),
    utcDateString: date.toUTCString(),
    localDateString: date.toLocaleString(),
    isoString: date.toISOString(),
    relativeTime,
  };
}

export function parseDateStringToTimestamp(dateInput: string): TimestampDetails | null {
  if (!dateInput.trim()) return null;
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return null;
  return parseTimestampToDetails(date.getTime(), "milliseconds");
}

// ==========================================
// 6. UTF-8 SAFE BASE64 ENCODER & DECODER
// ==========================================
export function utf8ToBase64(str: string, urlSafe = false): string {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  let base64 = btoa(binary);
  if (urlSafe) {
    base64 = base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  return base64;
}

export function base64ToUtf8(base64Str: string): string {
  let normalized = base64Str.trim().replace(/-/g, "+").replace(/_/g, "/");
  while (normalized.length % 4 !== 0) {
    normalized += "=";
  }
  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const decoder = new TextDecoder("utf-8");
  return decoder.decode(bytes);
}

// ==========================================
// 7. JWT DEBUGGER / DECODER
// ==========================================
export interface JwtDecodedResult {
  header: Record<string, any>;
  payload: Record<string, any>;
  signature: string;
  isExpired?: boolean;
  expiresAtFormatted?: string;
  issuedAtFormatted?: string;
  notBeforeFormatted?: string;
}

export function decodeJwtToken(token: string): JwtDecodedResult | null {
  const trimmed = token.trim();
  if (!trimmed) return null;
  const parts = trimmed.split(".");
  if (parts.length !== 3) return null;

  try {
    const headerStr = base64ToUtf8(parts[0]);
    const payloadStr = base64ToUtf8(parts[1]);
    const header = JSON.parse(headerStr);
    const payload = JSON.parse(payloadStr);
    const signature = parts[2];

    let isExpired: boolean | undefined;
    let expiresAtFormatted: string | undefined;
    let issuedAtFormatted: string | undefined;
    let notBeforeFormatted: string | undefined;

    const nowSec = Math.floor(Date.now() / 1000);

    if (typeof payload.exp === "number") {
      isExpired = nowSec >= payload.exp;
      expiresAtFormatted = new Date(payload.exp * 1000).toLocaleString();
    }
    if (typeof payload.iat === "number") {
      issuedAtFormatted = new Date(payload.iat * 1000).toLocaleString();
    }
    if (typeof payload.nbf === "number") {
      notBeforeFormatted = new Date(payload.nbf * 1000).toLocaleString();
    }

    return {
      header,
      payload,
      signature,
      isExpired,
      expiresAtFormatted,
      issuedAtFormatted,
      notBeforeFormatted,
    };
  } catch {
    return null;
  }
}

// ==========================================
// 8. SQL FORMATTER (Tokenizer-Based)
// ==========================================
export function formatSqlQuery(sql: string): string {
  if (!sql.trim()) return "";
  // Preserve raw literals, quoted identifiers and comments, including embedded newlines.
  // Unknown dialect constructs are left alone; this is a formatter, not a SQL validator.
  const protectedToken = /--[^\r\n]*(?:\r?\n|$)|\/\*[\s\S]*?(?:\*\/|$)|\$([A-Za-z_]\w*|)\$[\s\S]*?\$\1\$|'(?:''|\\[\s\S]|[^'])*(?:'|$)|"(?:""|\\[\s\S]|[^"])*(?:"|$)|`(?:``|\\[\s\S]|[^`])*(?:`|$)|\[(?:\]\]|[^\]])*(?:\]|$)/g;
  const major = /\b(SELECT|FROM|WHERE|GROUP[ \t]+BY|ORDER[ \t]+BY|HAVING|LIMIT|OFFSET|UNION[ \t]+ALL|UNION|INSERT[ \t]+INTO|VALUES|UPDATE|SET|DELETE[ \t]+FROM|LEFT[ \t]+JOIN|RIGHT[ \t]+JOIN|INNER[ \t]+JOIN|FULL[ \t]+OUTER[ \t]+JOIN|CROSS[ \t]+JOIN|JOIN|ON)\b/gi;
  const formatCode = (segment: string) => segment
    .replace(major, (keyword) => "\n" + keyword.toUpperCase())
    .replace(/,[ \t]*/g, ",\n  ");
  let result = "", last = 0;
  for (const token of sql.matchAll(protectedToken)) {
    const index = token.index!;
    result += formatCode(sql.slice(last, index)) + token[0];
    last = index + token[0].length;
  }
  result += formatCode(sql.slice(last));
  // Only trim outer whitespace; never trim the interior of protected tokens.
  return result.trimStart().trimEnd();
}

// ==========================================
// 9. MD5 CHECKSUM (Legacy Checksum Algorithm)
// ==========================================
export function md5(string: string): string {
  function rotateLeft(lValue: number, iShiftBits: number) {
    return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
  }
  function addUnsigned(lX: number, lY: number) {
    const lX8 = lX & 0x80000000;
    const lY8 = lY & 0x80000000;
    const lX4 = lX & 0x40000000;
    const lY4 = lY & 0x40000000;
    const lResult = (lX & 0x3fffffff) + (lY & 0x3fffffff);
    if (lX4 & lY4) return lResult ^ 0x80000000 ^ lX8 ^ lY8;
    if (lX4 | lY4) {
      if (lResult & 0x40000000) return lResult ^ 0xc0000000 ^ lX8 ^ lY8;
      return lResult ^ 0x40000000 ^ lX8 ^ lY8;
    }
    return lResult ^ lX8 ^ lY8;
  }
  function F(x: number, y: number, z: number) { return (x & y) | (~x & z); }
  function G(x: number, y: number, z: number) { return (x & z) | (y & ~z); }
  function H(x: number, y: number, z: number) { return x ^ y ^ z; }
  function I(x: number, y: number, z: number) { return y ^ (x | ~z); }
  function FF(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function GG(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function HH(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function II(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function convertToWordArray(str: string) {
    let lWordCount;
    const lMessageLength = str.length;
    const lNumberOfWordsTemp1 = lMessageLength + 8;
    const lNumberOfWordsTemp2 = (lNumberOfWordsTemp1 - (lNumberOfWordsTemp1 % 64)) / 64;
    const lNumberOfWords = (lNumberOfWordsTemp2 + 1) * 16;
    const lWordArray = new Array(lNumberOfWords - 1);
    let lBytePosition = 0;
    let lByteCount = 0;
    while (lByteCount < lMessageLength) {
      lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] = (lWordArray[lWordCount] | (str.charCodeAt(lByteCount) << lBytePosition));
      lByteCount++;
    }
    lWordCount = (lByteCount - (lByteCount % 4)) / 4;
    lBytePosition = (lByteCount % 4) * 8;
    lWordArray[lWordCount] = (lWordArray[lWordCount] | (0x80 << lBytePosition));
    lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
    lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
    return lWordArray;
  }

  function wordToHex(lValue: number) {
    let wordToHexValue = "", wordToHexValueTemp = "", lByte, lCount;
    for (lCount = 0; lCount <= 3; lCount++) {
      lByte = (lValue >>> (lCount * 8)) & 255;
      wordToHexValueTemp = "0" + lByte.toString(16);
      wordToHexValue = wordToHexValue + wordToHexValueTemp.substr(wordToHexValueTemp.length - 2, 2);
    }
    return wordToHexValue;
  }

  let x: number[] = [];
  let k, AA, BB, CC, DD, a, b, c, d;
  const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
  const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
  const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
  const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

  const encoder = new TextEncoder();
  const bytes = encoder.encode(string);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  x = convertToWordArray(binary);

  a = 0x67452301; b = 0xefcdab89; c = 0x98badcfe; d = 0x10325476;

  for (k = 0; k < x.length; k += 16) {
    AA = a; BB = b; CC = c; DD = d;
    a = FF(a, b, c, d, x[k + 0] || 0, S11, 0xd76aa478);
    d = FF(d, a, b, c, x[k + 1] || 0, S12, 0xe8c7b756);
    c = FF(c, d, a, b, x[k + 2] || 0, S13, 0x242070db);
    b = FF(b, c, d, a, x[k + 3] || 0, S14, 0xc1bdceee);
    a = FF(a, b, c, d, x[k + 4] || 0, S11, 0xf57c0faf);
    d = FF(d, a, b, c, x[k + 5] || 0, S12, 0x4787c62a);
    c = FF(c, d, a, b, x[k + 6] || 0, S13, 0xa8304613);
    b = FF(b, c, d, a, x[k + 7] || 0, S14, 0xfd469501);
    a = FF(a, b, c, d, x[k + 8] || 0, S11, 0x698098d8);
    d = FF(d, a, b, c, x[k + 9] || 0, S12, 0x8b44f7af);
    c = FF(c, d, a, b, x[k + 10] || 0, S13, 0xffff5bb1);
    b = FF(b, c, d, a, x[k + 11] || 0, S14, 0x895cd7be);
    a = FF(a, b, c, d, x[k + 12] || 0, S11, 0x6b901122);
    d = FF(d, a, b, c, x[k + 13] || 0, S12, 0xfd987193);
    c = FF(c, d, a, b, x[k + 14] || 0, S13, 0xa679438e);
    b = FF(b, c, d, a, x[k + 15] || 0, S14, 0x49b40821);
    a = GG(a, b, c, d, x[k + 1] || 0, S21, 0xf61e2562);
    d = GG(d, a, b, c, x[k + 6] || 0, S22, 0xc040b340);
    c = GG(c, d, a, b, x[k + 11] || 0, S23, 0x265e5a51);
    b = GG(b, c, d, a, x[k + 0] || 0, S24, 0xe9b6c7aa);
    a = GG(a, b, c, d, x[k + 5] || 0, S21, 0xd62f105d);
    d = GG(d, a, b, c, x[k + 10] || 0, S22, 0x2441453);
    c = GG(c, d, a, b, x[k + 15] || 0, S23, 0xd8a1e681);
    b = GG(b, c, d, a, x[k + 4] || 0, S24, 0xe7d3fbc8);
    a = GG(a, b, c, d, x[k + 9] || 0, S21, 0x21e1cde6);
    d = GG(d, a, b, c, x[k + 14] || 0, S22, 0xc33707d6);
    c = GG(c, d, a, b, x[k + 3] || 0, S23, 0xf4d50d87);
    b = GG(b, c, d, a, x[k + 8] || 0, S24, 0x455a14ed);
    a = GG(a, b, c, d, x[k + 13] || 0, S21, 0xa9e3e905);
    d = GG(d, a, b, c, x[k + 2] || 0, S22, 0xfcefa3f8);
    c = GG(c, d, a, b, x[k + 7] || 0, S23, 0x676f02d9);
    b = GG(b, c, d, a, x[k + 12] || 0, S24, 0x8d2a4c8a);
    a = HH(a, b, c, d, x[k + 5] || 0, S31, 0xfffa3942);
    d = HH(d, a, b, c, x[k + 8] || 0, S32, 0x8771f681);
    c = HH(c, d, a, b, x[k + 11] || 0, S33, 0x6d9d6122);
    b = HH(b, c, d, a, x[k + 14] || 0, S34, 0xfde5380c);
    a = HH(a, b, c, d, x[k + 1] || 0, S31, 0xa4beea44);
    d = HH(d, a, b, c, x[k + 4] || 0, S32, 0x4bdecfa9);
    c = HH(c, d, a, b, x[k + 7] || 0, S33, 0xf6bb4b60);
    b = HH(b, c, d, a, x[k + 10] || 0, S34, 0xbebfbc70);
    a = HH(a, b, c, d, x[k + 13] || 0, S31, 0x289b7ec6);
    d = HH(d, a, b, c, x[k + 0] || 0, S32, 0xeaa127fa);
    c = HH(c, d, a, b, x[k + 3] || 0, S33, 0xd4ef3085);
    b = HH(b, c, d, a, x[k + 6] || 0, S34, 0x4881d05);
    a = HH(a, b, c, d, x[k + 9] || 0, S31, 0xd9d4d039);
    d = HH(d, a, b, c, x[k + 12] || 0, S32, 0xe6db99e5);
    c = HH(c, d, a, b, x[k + 15] || 0, S33, 0x1fa27cf8);
    b = HH(b, c, d, a, x[k + 2] || 0, S34, 0xc4ac5665);
    a = II(a, b, c, d, x[k + 0] || 0, S41, 0xf4292244);
    d = II(d, a, b, c, x[k + 7] || 0, S42, 0x432aff97);
    c = II(c, d, a, b, x[k + 14] || 0, S43, 0xab9423a7);
    b = II(b, c, d, a, x[k + 5] || 0, S44, 0xfc93a039);
    a = II(a, b, c, d, x[k + 12] || 0, S41, 0x655b59c3);
    d = II(d, a, b, c, x[k + 3] || 0, S42, 0x8f0ccc92);
    c = II(c, d, a, b, x[k + 10] || 0, S43, 0xffeff47d);
    b = II(b, c, d, a, x[k + 1] || 0, S44, 0x85845dd1);
    a = II(a, b, c, d, x[k + 8] || 0, S41, 0x6fa87e4f);
    d = II(d, a, b, c, x[k + 15] || 0, S42, 0xfe2ce6e0);
    c = II(c, d, a, b, x[k + 6] || 0, S43, 0xa3014314);
    b = II(b, c, d, a, x[k + 13] || 0, S44, 0x4e0811a1);
    a = II(a, b, c, d, x[k + 4] || 0, S41, 0xf7537e82);
    d = II(d, a, b, c, x[k + 11] || 0, S42, 0xbd3af235);
    c = II(c, d, a, b, x[k + 2] || 0, S43, 0x2ad7d2bb);
    b = II(b, c, d, a, x[k + 9] || 0, S44, 0xeb86d391);
    a = addUnsigned(a, AA);
    b = addUnsigned(b, BB);
    c = addUnsigned(c, CC);
    d = addUnsigned(d, DD);
  }

  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
}

// ==========================================
// 10. PERCENTAGE CALCULATOR
// ==========================================
export function calculatePercentage(
  type: "percent" | "change" | "reverse",
  v1: number,
  v2: number
): { result: number; text: string; formula: string } | null {
  if (Number.isNaN(v1) || Number.isNaN(v2)) return null;

  switch (type) {
    case "percent": {
      const res = (v2 * v1) / 100;
      return {
        result: Number(res.toFixed(2)),
        text: `${v1}% of ${v2} is ${res.toFixed(2)}`,
        formula: `(${v2} × ${v1}) ÷ 100 = ${res.toFixed(2)}`,
      };
    }
    case "change": {
      if (v1 === 0) return null; // Avoid division by zero
      const res = ((v2 - v1) / Math.abs(v1)) * 100;
      const direction = res >= 0 ? "increase" : "decrease";
      return {
        result: Number(res.toFixed(2)),
        text: `${Math.abs(res).toFixed(2)}% ${direction}`,
        formula: `((${v2} - ${v1}) ÷ |${v1}|) × 100 = ${res.toFixed(2)}%`,
      };
    }
    case "reverse": {
      if (v2 === 0) return null; // Avoid division by zero
      const res = (v1 * 100) / v2;
      return {
        result: Number(res.toFixed(2)),
        text: `${v1} is ${v2}% of ${res.toFixed(2)}`,
        formula: `(${v1} × 100) ÷ ${v2} = ${res.toFixed(2)}`,
      };
    }
    default:
      return null;
  }
}

// ==========================================
// 11. DISCOUNT CALCULATOR
// ==========================================
export function calculateDiscount(
  originalPrice: number,
  discountPercentage: number,
  taxPercentage = 0
): {
  savings: number;
  discountedPrice: number;
  taxAmount: number;
  finalPrice: number;
  formattedFinalPrice: string;
  formattedSavings: string;
  formattedTaxAmount: string;
} | null {
  if (
    ![originalPrice, discountPercentage, taxPercentage].every(Number.isFinite) ||
    discountPercentage > 100 ||
    originalPrice <= 0 ||
    discountPercentage < 0 ||
    taxPercentage < 0
  ) {
    return null;
  }

  const savings = (originalPrice * discountPercentage) / 100;
  const discountedPrice = Math.max(0, originalPrice - savings);
  const taxAmount = (discountedPrice * taxPercentage) / 100;
  const finalPrice = discountedPrice + taxAmount;
  if (![savings, discountedPrice, taxAmount, finalPrice].every(Number.isFinite)) return null;

  return {
    savings: Number(savings.toFixed(2)),
    discountedPrice: Number(discountedPrice.toFixed(2)),
    taxAmount: Number(taxAmount.toFixed(2)),
    finalPrice: Number(finalPrice.toFixed(2)),
    formattedFinalPrice: finalPrice.toFixed(2),
    formattedSavings: savings.toFixed(2),
    formattedTaxAmount: taxAmount.toFixed(2),
  };
}

// ==========================================
// 12. CGPA TO PERCENTAGE CONVERTER
// ==========================================
export type CgpaFormula = "linear" | "cbse" | "mumbai" | "custom";

export function convertCgpaToPercentage(
  cgpa: number,
  scale: number,
  formula: CgpaFormula,
  customMultiplier = 10
): { percentage: number; formulaLabel: string } | null {
  if (Number.isNaN(cgpa) || Number.isNaN(scale) || cgpa < 0 || cgpa > scale) {
    return null;
  }

  let percentage = 0;
  let formulaLabel = "";

  switch (formula) {
    case "cbse":
      percentage = cgpa * 9.5;
      formulaLabel = `${cgpa} × 9.5 = ${percentage.toFixed(2)}% (CBSE)`;
      break;
    case "mumbai":
      percentage = (cgpa - 0.75) * 10;
      formulaLabel = `(${cgpa} - 0.75) × 10 = ${percentage.toFixed(2)}% (Mumbai Univ)`;
      break;
    case "custom":
      percentage = cgpa * customMultiplier;
      formulaLabel = `${cgpa} × ${customMultiplier} = ${percentage.toFixed(2)}%`;
      break;
    case "linear":
    default:
      percentage = (cgpa / scale) * 100;
      formulaLabel = `(${cgpa} ÷ ${scale}) × 100 = ${percentage.toFixed(2)}%`;
      break;
  }

  return {
    percentage: Number(percentage.toFixed(2)),
    formulaLabel,
  };
}


// Native component encoding preserves reserved characters and Unicode.
export function transformUrlComponent(value: string, mode: "encode" | "decode", formStyle = false): string | null {
  try {
    if (value.length > 250_000) return null;
    if (mode === "encode") {
      const encoded = encodeURIComponent(value);
      return formStyle ? encoded.replace(/%20/g, "+") : encoded;
    }
    return decodeURIComponent(formStyle ? value.replace(/\+/g, " ") : value);
  } catch { return null; }
}
export function normalizeOpaqueHex(value: string): string | null {
  let h = value.trim().replace(/^#/, "");
  if (/^[\da-f]{3}$/i.test(h)) h = h.split("").map(c=>c+c).join("");
  return /^[\da-f]{6}$/i.test(h) ? "#" + h.toLowerCase() : null;
}
export function contrastRatio(foreground: string, background: string): number | null {
  const a = normalizeOpaqueHex(foreground), b = normalizeOpaqueHex(background);
  if (!a || !b) return null;
  const luminance = (hex:string) => {
    const [r,g,b] = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16) / 255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
    return 0.2126*r + 0.7152*g + 0.0722*b;
  };
  const x=luminance(a), y=luminance(b);
  return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
}
export function parsePdfPageSelection(input: string, count: number): number[] | null {
  if (!Number.isInteger(count) || count < 1 || count > 300 || input.length > 1500) return null;
  const result = new Set<number>();
  for(const part of input.split(",")) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) return null;
    const from = Number(match[1]), to = Number(match[2] || match[1]);
    if (!Number.isSafeInteger(from)||!Number.isSafeInteger(to)||from<1||to>count||from>to) return null;
    for(let i=from;i<=to;i++) result.add(i-1);
  }
  return [...result];
}
