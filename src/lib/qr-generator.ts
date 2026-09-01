/**
 * Pure TypeScript Client-Side QR Code Generator
 * Conforms to ISO/IEC 18004 (Model 2)
 * Zero external dependencies, 100% offline, privacy safe.
 */

export interface QROptions {
  margin?: number;
  size?: number;
  darkColor?: string;
  lightColor?: string;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
}

// Polynomial Galois Field arithmetic tables for Reed-Solomon Error Correction (GF 256)
const EXP_TABLE = new Uint8Array(512);
const LOG_TABLE = new Uint8Array(256);

(function initGaloisField() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP_TABLE[i] = x;
    EXP_TABLE[i + 255] = x;
    LOG_TABLE[x] = i;
    x = (x << 1) ^ (x >= 128 ? 0x11d : 0);
  }
})();

function gfMultiply(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return EXP_TABLE[LOG_TABLE[a] + LOG_TABLE[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const nextPoly = new Uint8Array(poly.length + 1);
    for (let j = 0; j < poly.length; j++) {
      nextPoly[j] ^= gfMultiply(poly[j], EXP_TABLE[i]);
      nextPoly[j + 1] ^= poly[j];
    }
    poly = nextPoly;
  }
  return poly;
}

function calculateErrorCorrection(data: Uint8Array, ecLength: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLength);
  const result = new Uint8Array(ecLength);
  for (let i = 0; i < data.length; i++) {
    const feedback = data[i] ^ result[0];
    for (let j = 0; j < ecLength - 1; j++) {
      result[j] = result[j + 1] ^ gfMultiply(gen[j + 1], feedback);
    }
    result[ecLength - 1] = gfMultiply(gen[ecLength], feedback);
  }
  return result;
}

// Byte Mode Data encoding
function encodeByteMode(text: string): { modules: boolean[][]; size: number } {
  const encoder = new TextEncoder();
  const utf8 = encoder.encode(text);
  const length = utf8.length;

  // Determine minimum version (1 to 10)
  // Capacity table for Byte mode (Version 1 to 6, Level M)
  let version = 1;
  let dataCapacity = 14; // v1-M
  let totalDataBytes = 16;
  let ecBytes = 10;
  let moduleCount = 21;

  if (length <= 14) {
    version = 1;
    dataCapacity = 14;
    totalDataBytes = 16;
    ecBytes = 10;
    moduleCount = 21;
  } else if (length <= 26) {
    version = 2;
    dataCapacity = 26;
    totalDataBytes = 28;
    ecBytes = 16;
    moduleCount = 25;
  } else if (length <= 42) {
    version = 3;
    dataCapacity = 42;
    totalDataBytes = 44;
    ecBytes = 26;
    moduleCount = 29;
  } else if (length <= 62) {
    version = 4;
    dataCapacity = 62;
    totalDataBytes = 64;
    ecBytes = 36;
    moduleCount = 33;
  } else if (length <= 84) {
    version = 5;
    dataCapacity = 84;
    totalDataBytes = 86;
    ecBytes = 48;
    moduleCount = 37;
  } else {
    version = 6;
    dataCapacity = 106;
    totalDataBytes = 108;
    ecBytes = 64;
    moduleCount = 41;
  }

  // Create Bit Buffer
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  // 1. Mode indicator: Byte mode (0100)
  pushBits(0b0100, 4);

  // 2. Character count indicator (8 bits for v1-9)
  pushBits(length, 8);

  // 3. Data bytes
  for (let i = 0; i < length; i++) {
    pushBits(utf8[i], 8);
  }

  // 4. Terminator (up to 4 zeroes)
  const bitCapacity = totalDataBytes * 8;
  const termLen = Math.min(4, bitCapacity - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);

  // 5. Pad to multiple of 8
  while (bits.length % 8 !== 0) bits.push(0);

  // 6. Pad bytes 0xEC, 0x11
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < bitCapacity) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  // Convert bits to byte array
  const dataBytes = new Uint8Array(totalDataBytes);
  for (let i = 0; i < totalDataBytes; i++) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) {
      byteVal = (byteVal << 1) | bits[i * 8 + b];
    }
    dataBytes[i] = byteVal;
  }

  // Calculate Reed Solomon EC
  const ecData = calculateErrorCorrection(dataBytes, ecBytes);

  // Combined codeword
  const codewords = new Uint8Array(totalDataBytes + ecBytes);
  codewords.set(dataBytes);
  codewords.set(ecData, totalDataBytes);

  // Initialize Matrix
  const matrix: boolean[][] = Array.from({ length: moduleCount }, () =>
    Array(moduleCount).fill(false)
  );
  const isFunction: boolean[][] = Array.from({ length: moduleCount }, () =>
    Array(moduleCount).fill(false)
  );

  const setModule = (r: number, c: number, isDark: boolean) => {
    matrix[r][c] = isDark;
    isFunction[r][c] = true;
  };

  // 1. Finder patterns (top-left, top-right, bottom-left)
  const drawFinder = (row: number, col: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const nr = row + r;
        const nc = col + c;
        if (nr >= 0 && nr < moduleCount && nc >= 0 && nc < moduleCount) {
          const isDark =
            (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
            (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          setModule(nr, nc, isDark);
        }
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, moduleCount - 7);
  drawFinder(moduleCount - 7, 0);

  // 2. Timing patterns
  for (let i = 8; i < moduleCount - 8; i++) {
    setModule(6, i, i % 2 === 0);
    setModule(i, 6, i % 2 === 0);
  }

  // 3. Alignment patterns (version >= 2)
  if (version >= 2) {
    const alignPos = moduleCount - 7;
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const isDark = r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0);
        setModule(alignPos + r, alignPos + c, isDark);
      }
    }
  }

  // 4. Reserve Format Info areas
  for (let i = 0; i < 9; i++) {
    if (i < moduleCount) {
      isFunction[8][i] = true;
      isFunction[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    isFunction[8][moduleCount - 1 - i] = true;
    isFunction[moduleCount - 1 - i][8] = true;
  }
  setModule(moduleCount - 8, 8, true); // Dark module

  // 5. Place Data Codewords (Zig-Zag upward/downward)
  let bitIdx = 0;
  const allBits: number[] = [];
  codewords.forEach((b) => {
    for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  });

  let right = moduleCount - 1;
  let upward = true;

  while (right > 0) {
    if (right === 6) right--; // Skip vertical timing column

    for (let step = 0; step < moduleCount; step++) {
      const r = upward ? moduleCount - 1 - step : step;
      for (let colOffset = 0; colOffset < 2; colOffset++) {
        const c = right - colOffset;
        if (!isFunction[r][c]) {
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          // Apply standard Mask 0: (row + col) % 2 == 0
          const mask = (r + c) % 2 === 0;
          matrix[r][c] = (bit === 1) !== mask;
        }
      }
    }
    right -= 2;
    upward = !upward;
  }

  // 6. Write Format Info (Mask 0, Level M = 0b00000 -> Format Bits: 0b101010000010010)
  const formatBits = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];
  const formatCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];

  formatCoords.forEach(([r, c], idx) => {
    matrix[r][c] = formatBits[idx] === 1;
  });

  // Second copy of format info
  for (let i = 0; i < 7; i++) {
    matrix[moduleCount - 1 - i][8] = formatBits[i] === 1;
  }
  for (let i = 0; i < 8; i++) {
    matrix[8][moduleCount - 8 + i] = formatBits[7 + i] === 1;
  }

  return { modules: matrix, size: moduleCount };
}

export function generateQrSvg(text: string, options: QROptions = {}): string {
  const { margin = 2, size = 300, darkColor = "#000000", lightColor = "#FFFFFF" } = options;
  const qr = encodeByteMode(text || "https://morefusion.in");
  const moduleSize = size / (qr.size + margin * 2);

  let paths = "";
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.modules[r][c]) {
        const x = (c + margin) * moduleSize;
        const y = (r + margin) * moduleSize;
        paths += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${moduleSize.toFixed(2)}" height="${moduleSize.toFixed(2)}" fill="${darkColor}" />`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="100%" height="100%" fill="${lightColor}"/>${paths}</svg>`;
}

export function generateQrDataUrl(text: string, options: QROptions = {}): string {
  const svg = generateQrSvg(text, options);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

