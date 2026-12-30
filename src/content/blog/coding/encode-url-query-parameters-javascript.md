---
title: "Why URL Parameters Break with +, & or #: How to Fix Them in JavaScript"
description: "Fix lost plus signs, ampersands and hashtags in URL query parameters. Compare encodeURIComponent and URLSearchParams with tested examples."
excerpt: "If C++ becomes C, an ampersand splits your search, or a hashtag disappears, the bug is usually URL encoding. Here is how to reproduce and fix it."
seoTitle: "How to Encode URL Query Parameters in JavaScript (+, &, #)"
seoDescription: "Fix +, & and # in query parameters with encodeURIComponent and URLSearchParams. Tested JavaScript examples, double-encoding fixes and a free encoder."
date: "2026-12-30T12:16:00Z"
author: "MoreFusion Editorial"
category: "coding"
image: "/blog/encode-url-query-parameters-javascript.svg"
imageAlt: "Browser query value converted into percent-encoded text"
tags: ["JavaScript","URL","encoding","web development","dev"]
---

If someone searches a website for `C++ & Python #1`, they should get results for that exact phrase. Instead, the search box might return only C, the ampersand might be treated as another field, and the hashtag might disappear. The problem is usually not the search engine. It's the way the search value was placed in the URL.

**The short answer:** use `encodeURIComponent()` for a single raw query value, or use `URL` and `URLSearchParams` to build a query from raw values. Don't pass an already-encoded value to `URLSearchParams`, and don't encode an entire URL with `encodeURIComponent()`.

Try the examples with our [free URL encoder and decoder](/tools/url-encoder). You can also run the code in a browser's developer console or Node.js. All examples use `example.com` and hypothetical search text; none contacts a real search service.

## Reproduce the problem in one minute

Suppose a form contains the text `C++ & Python #1`. A common mistake is to build a query string by joining strings without encoding the value.

```js
const term = "C++ & Python #1";
const broken = new URL("https://example.com/search?q=" + term);
console.log(JSON.stringify(broken.searchParams.get("q")));
console.log([...broken.searchParams.keys()]);
console.log(broken.hash);
```

The example returned the following:

```text
"C   "
["q", " Python "]
#1
```

The value of `q` contains C followed by three spaces. Another key appeared, and `#1` is now the fragment. Each character has a role when used literally in URL syntax.

| Character inside a query value | What happens if left unencoded | Encoded value |
| --- | --- | --- |
| Space | May need escaping | `%20` or `+` in form serialization |
| `+` | Form-style parsing reads it as a space | `%2B` |
| `&` | Separates query parameters | `%26` |
| `#` | Begins the fragment | `%23` |
| `%` | Can begin a percent escape | `%25` |
| `=` | Can separate a parameter name from its value | `%3D` |

## Fix 1: Encode a single query value

If you already have an address and a raw value, encode the value before adding it to the URL.

```js
const term = "C++ & Python #1";
const encoded = encodeURIComponent(term);
const url = "https://example.com/search?q=" + encoded;
console.log(url);
// https://example.com/search?q=C%2B%2B%20%26%20Python%20%231
console.log(new URL(url).searchParams.get("q"));
// C++ & Python #1
```

Read [MDN's encodeURIComponent reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) for the character rules. The function also handles non-ASCII text using UTF-8. For example, encoding `नमस्ते` returns `%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87`.

## Fix 2: Let URLSearchParams build the query

When a form has several filters, manual concatenation gets difficult to review. The `URL` object can build the query for you.

```js
const url = new URL("https://example.com/search");
url.searchParams.set("q", "C++ & Python #1");
url.searchParams.set("page", "2");
console.log(url.href);
// https://example.com/search?q=C%2B%2B+%26+Python+%231&page=2
console.log(url.searchParams.get("q"));
// C++ & Python #1
```

The result uses `+` for spaces. That is expected in this serialization. Literal plus signs become `%2B`, so the two situations stay distinguishable. See [MDN's URLSearchParams guide](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams). For new code with several query parameters, this is the approach we recommend. It's easier to add filters and less likely to confuse a delimiter with user data.

## Why encodeURI does not fix this example

`encodeURI()` is designed for a whole URI and deliberately preserves structural characters such as `&` and `#`. Applied to the broken address above, it fails to preserve the search as one value.

```js
encodeURI("https://example.com/search?q=C++ & Python #1");
// https://example.com/search?q=C++%20&%20Python%20#1
```

Use it only if that behaviour is what you intend. Use `encodeURIComponent()` for one component, not the entire address.

## Fix double encoding: avoid encoding twice

If you see `%252B` instead of `%2B`, your value may have been encoded twice.

```js
const alreadyEncoded = encodeURIComponent("A+B");
console.log(alreadyEncoded); // A%2BB
console.log(new URLSearchParams({ q: alreadyEncoded }).toString());
// q=A%252BB
console.log(new URLSearchParams({ q: "A+B" }).toString());
// q=A%2BB
```

The constructor treats supplied values as raw data. If the original value is available, pass it directly. When debugging an existing encoded URL, parse the URL and retrieve its value rather than guessing how many rounds of decoding have already happened.

## Check your own input without writing code

Open [MoreFusion URL Encoder & Decoder](/tools/url-encoder). Paste a raw query value, not the whole address, and select **Encode component**. With `C++ & Python #1`, the output should match the first fixed example. Use **Reverse operation** to recover the original value. Enable form-style spaces only if your target uses that convention.

We confirmed the round trip on the live tool and independently reproduced the JavaScript examples. For real applications, also validate inputs on the server. URL encoding is not encryption, authentication or protection against SQL injection. Avoid placing passwords, session tokens and sensitive information in URLs.

## Quick debugging checklist

- Are you encoding a complete address or only a parameter value?
- Does the raw value contain `+`, `&`, `#` or `%`?
- Are you encoding exactly once with the appropriate function?
- Does `URL.searchParams.get()` return the original text after parsing?
- Does the same process work for non-English input?

Treat user input as data, not URL syntax. If you can read the exact original text after building and parsing the URL, you have solved this encoding problem.

*Examples verified on December 30, 2026. Sources: [MDN encodeURIComponent](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent) and [MDN URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams).*
