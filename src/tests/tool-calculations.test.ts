import { describe, it } from "node:test";
import * as assert from "node:assert";
import {
  calculateLoanEmi, transformUrlComponent, contrastRatio, parsePdfPageSelection,
  convertNumberSystem,
  calculateBmi,
  imperialToMetric,
  calculateGst,
  parseTimestampToDetails,
  parseDateStringToTimestamp,
  utf8ToBase64,
  base64ToUtf8,
  decodeJwtToken,
  formatSqlQuery,
  md5,
  calculatePercentage,
  calculateDiscount,
  convertCgpaToPercentage,
} from "../lib/tool-calculations";

describe("Loan EMI Calculation Engine", () => {
  it("calculates standard loan EMI correctly", () => {
    const result = calculateLoanEmi({ principal: 100000, annualInterestRate: 10, termMonths: 12 });
    assert.notStrictEqual(result, null);
    if (!result) return;
    assert.strictEqual(result.formattedEmi, "8791.59");
    assert.strictEqual(result.formattedTotalPayment, "105499.06");
    assert.strictEqual(result.formattedTotalInterest, "5499.06");
  });

  it("handles 0% interest rate without NaN or division-by-zero", () => {
    const result = calculateLoanEmi({ principal: 120000, annualInterestRate: 0, termMonths: 12 });
    assert.notStrictEqual(result, null);
    if (!result) return;
    assert.strictEqual(result.formattedEmi, "10000.00");
    assert.strictEqual(result.formattedTotalPayment, "120000.00");
    assert.strictEqual(result.formattedTotalInterest, "0.00");
  });

  it("rejects negative principal, rate, or tenure", () => {
    assert.strictEqual(calculateLoanEmi({ principal: -50000, annualInterestRate: 5, termMonths: 24 }), null);
    assert.strictEqual(calculateLoanEmi({ principal: 50000, annualInterestRate: -5, termMonths: 24 }), null);
    assert.strictEqual(calculateLoanEmi({ principal: 50000, annualInterestRate: 5, termMonths: 0 }), null);
  });
});

describe("Number System Converter Engine", () => {
  it("converts valid decimal to binary, octal, hex correctly", () => {
    const res = convertNumberSystem("42", "decimal");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.binary, "101010");
    assert.strictEqual(res.octal, "52");
    assert.strictEqual(res.decimal, "42");
    assert.strictEqual(res.hex, "2A");
  });

  it("strictly rejects invalid digits for selected radix", () => {
    assert.strictEqual(convertNumberSystem("102", "binary"), null);
    assert.strictEqual(convertNumberSystem("89", "octal"), null);
    assert.strictEqual(convertNumberSystem("12a", "decimal"), null);
    assert.strictEqual(convertNumberSystem("12G", "hex"), null);
  });

  it("handles large integers with BigInt precision without overflow", () => {
    const largeDec = "9007199254740993"; // > Number.MAX_SAFE_INTEGER
    const res = convertNumberSystem(largeDec, "decimal");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.decimal, largeDec);
    assert.strictEqual(res.hex, "20000000000001");
  });
});

describe("BMI & Unit Conversion Engine", () => {
  it("calculates metric BMI and category correctly", () => {
    const res = calculateBmi(70, 175);
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.bmi, 22.9);
    assert.strictEqual(res.category, "Normal weight");
    assert.strictEqual(res.healthyWeightMinKg, 56.7);
    assert.strictEqual(res.healthyWeightMaxKg, 76.3);
  });

  it("converts imperial height/weight to metric correctly", () => {
    const res = imperialToMetric(154.32, 5, 9);
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(Number(res.weightKg.toFixed(1)), 70.0);
    assert.strictEqual(Number(res.heightCm.toFixed(1)), 175.3);
  });

  it("rejects non-positive height or weight", () => {
    assert.strictEqual(calculateBmi(0, 175), null);
    assert.strictEqual(calculateBmi(70, -10), null);
  });
});

describe("GST Tax Calculation Engine", () => {
  it("adds GST (Exclusive to Inclusive) with CGST/SGST/IGST breakdown", () => {
    const res = calculateGst(1000, 18, "add");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.formattedBaseAmount, "1000.00");
    assert.strictEqual(res.formattedGstAmount, "180.00");
    assert.strictEqual(res.formattedTotalAmount, "1180.00");
    assert.strictEqual(res.formattedCgst, "90.00");
    assert.strictEqual(res.formattedSgst, "90.00");
    assert.strictEqual(res.formattedIgst, "180.00");
  });

  it("extracts GST (Inclusive to Exclusive) accurately", () => {
    const res = calculateGst(1180, 18, "remove");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.formattedBaseAmount, "1000.00");
    assert.strictEqual(res.formattedGstAmount, "180.00");
    assert.strictEqual(res.formattedTotalAmount, "1180.00");
  });
});

describe("Timestamp Converter Engine", () => {
  it("converts standard Unix 10-digit seconds timestamp correctly", () => {
    const res = parseTimestampToDetails("1700000000");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.isoString, "2023-11-14T22:13:20.000Z");
    assert.strictEqual(res.utcDateString, "Tue, 14 Nov 2023 22:13:20 GMT");
  });

  it("converts 13-digit millisecond timestamp correctly", () => {
    const res = parseTimestampToDetails("1700000000000");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.isoString, "2023-11-14T22:13:20.000Z");
  });

  it("converts ISO date string back to epoch timestamp", () => {
    const res = parseDateStringToTimestamp("2023-11-14T22:13:20.000Z");
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.seconds, 1700000000);
  });
});

describe("Base64 Unicode & URL-Safe Engine", () => {
  it("encodes and decodes emojis and multi-byte UTF-8 scripts without crashing", () => {
    const original = "Hello World! 🚀 🇮🇳 हिंदी العربية 日本語";
    const encoded = utf8ToBase64(original);
    const decoded = base64ToUtf8(encoded);
    assert.strictEqual(decoded, original);
  });

  it("handles URL-safe base64 encoding correctly", () => {
    const original = "subjects?test=1&param=2";
    const encodedUrlSafe = utf8ToBase64(original, true);
    assert.strictEqual(encodedUrlSafe.includes("+"), false);
    assert.strictEqual(encodedUrlSafe.includes("/"), false);
    assert.strictEqual(base64ToUtf8(encodedUrlSafe), original);
  });
});

describe("JWT Debugger Parsing Engine", () => {
  it("parses valid standard JWT claims without error", () => {
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    const parsed = decodeJwtToken(token);
    assert.notStrictEqual(parsed, null);
    if (!parsed) return;
    assert.strictEqual(parsed.header.alg, "HS256");
    assert.strictEqual(parsed.payload.name, "John Doe");
    assert.strictEqual(parsed.payload.sub, "1234567890");
  });

  it("rejects invalid non-JWT tokens", () => {
    assert.strictEqual(decodeJwtToken("invalid-string"), null);
    assert.strictEqual(decodeJwtToken("a.b"), null);
  });
});

describe("SQL Formatter Engine", () => {
  it("formats SQL keywords and preserves column aliases with AS", () => {
    const raw = "select id, name as user_name, email from users where active = 1 order by id desc";
    const formatted = formatSqlQuery(raw);
    assert.strictEqual(formatted.includes("SELECT"), true);
    assert.strictEqual(formatted.includes("FROM users"), true);
    assert.strictEqual(formatted.includes("WHERE active = 1"), true);
    assert.strictEqual(formatted.includes("ORDER BY id desc"), true);
  });
});

describe("MD5 Checksum Engine", () => {
  it("generates correct RFC-1321 standard MD5 hashes", () => {
    assert.strictEqual(md5(""), "d41d8cd98f00b204e9800998ecf8427e");
    assert.strictEqual(md5("hello"), "5d41402abc4b2a76b9719d911017c592");
    assert.strictEqual(md5("morefusion"), "b89536fb01f0c9bc46dfa9aa2ee792f4");
  });
});

describe("Financial & Academic Calculations Engine", () => {
  it("calculates percentage correctly", () => {
    const res = calculatePercentage("percent", 25, 200);
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.result, 50);
  });

  it("calculates exact discount and savings", () => {
    const res = calculateDiscount(100, 15);
    assert.notStrictEqual(res, null);
    if (!res) return;
    assert.strictEqual(res.formattedFinalPrice, "85.00");
    assert.strictEqual(res.formattedSavings, "15.00");
  });

  it("converts CGPA to percentage using CBSE, Linear, and University formulas", () => {
    const cbseRes = convertCgpaToPercentage(9.0, 10, "cbse");
    assert.notStrictEqual(cbseRes, null);
    if (!cbseRes) return;
    assert.strictEqual(cbseRes.percentage, 85.5);

    const linearRes = convertCgpaToPercentage(3.6, 4.0, "linear");
    assert.notStrictEqual(linearRes, null);
    if (!linearRes) return;
    assert.strictEqual(linearRes.percentage, 90.0);

    const mumbaiRes = convertCgpaToPercentage(8.0, 10, "mumbai");
    assert.notStrictEqual(mumbaiRes, null);
    if (!mumbaiRes) return;
    assert.strictEqual(mumbaiRes.percentage, 72.5);
  });
});


describe("Release regression cases", () => {
  it("encodes and decodes URL components including reserved symbols", () => {
    const source = "C++ & Python #1";
    const encoded = "C%2B%2B%20%26%20Python%20%231";
    assert.strictEqual(transformUrlComponent(source,"encode"), encoded);
    assert.strictEqual(transformUrlComponent(encoded,"decode"),source);
    assert.strictEqual(transformUrlComponent("%ZZ","decode"),null);
    assert.strictEqual(transformUrlComponent("a+b","decode",true),"a b");
  });
  it("calculates WCAG ratios and rejects invalid colors", () => {
    assert.strictEqual(contrastRatio("#000","#fff"),21);
    assert.strictEqual(contrastRatio("#abcd00","#abcd00"),1);
    assert.strictEqual(contrastRatio("transparent","#fff"),null);
  });
  it("selects PDF ranges in order, with no duplicate pages", () => {
    assert.deepStrictEqual(parsePdfPageSelection("3,1-2,2",3),[2,0,1]);
    for(const invalid of ["0","4","3-1","1,","foo"]) assert.strictEqual(parsePdfPageSelection(invalid,3),null);
  });
  it("preserves SQL string, quoted identifier, dollar literal and comment contents", () => {
    const literals = ["'a,  from here'","'it''s, fine'","$tag$select, $other$ from$tag$","/* from, where */",'"from, select"'];
    const result = formatSqlQuery("select "+literals.join(",")+" from table_name");
    for (const literal of literals) assert.ok(result.includes(literal),literal);
  });
  it("interprets early epoch and pre-epoch dates explicitly", () => {
    assert.strictEqual(parseTimestampToDetails(-1000,"milliseconds")?.seconds,-1);
    assert.strictEqual(parseTimestampToDetails(-1,"seconds")?.milliseconds,-1000);
    assert.strictEqual(parseDateStringToTimestamp("1970-01-01T00:00:01Z")?.milliseconds,1000);
    assert.strictEqual(parseDateStringToTimestamp("1969-12-31T23:59:59Z")?.milliseconds,-1000);
  });
  it("rejects impossible discounts and pathological loan inputs", () => {
    assert.strictEqual(calculateDiscount(100,125),null);
    assert.strictEqual(calculateDiscount(Infinity,10),null);
    assert.strictEqual(calculateLoanEmi({principal:1000,annualInterestRate:10,termMonths:100000}),null);
  });
});
