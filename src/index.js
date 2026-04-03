/**
 * desislug — Universal multilingual slug generator
 */

/* --------------------------------------------------
   CHARACTER MAP
-------------------------------------------------- */

const charMap = {

  /* ===== Bangla ===== */
  "অ":"o","আ":"a","ই":"i","ঈ":"i","উ":"u","ঊ":"u",
  "ঋ":"ri","এ":"e","ঐ":"oi","ও":"o","ঔ":"ou",

  "ক":"k","খ":"kh","গ":"g","ঘ":"gh","ঙ":"ng",
  "চ":"ch","ছ":"chh","জ":"j","ঝ":"jh","ঞ":"n",
  "ট":"t","ঠ":"th","ড":"d","ঢ":"dh","ণ":"n",
  "ত":"t","থ":"th","দ":"d","ধ":"dh","ন":"n",
  "প":"p","ফ":"ph","ব":"b","ভ":"bh","ম":"m",
  "য":"y","য়":"y","র":"r","ল":"l",
  "শ":"sh","ষ":"sh","স":"s","হ":"h",

  /* vowel signs */
  "া":"a","ি":"i","ী":"i","ু":"u","ূ":"u",
  "ে":"e","ৈ":"oi","ো":"o","ৌ":"ou",
  "ং":"ng","ঃ":"h","ঁ":"n",

  /* ===== Hindi ===== */
  "अ":"a","आ":"aa","इ":"i","ई":"ii",
  "उ":"u","ए":"e","ओ":"o",
  "क":"k","ख":"kh","ग":"g","च":"ch",
  "ज":"j","त":"t","द":"d","न":"n",
  "प":"p","ब":"b","म":"m","र":"r",
  "ल":"l","स":"s","ह":"h"
};

/* --------------------------------------------------
   TRANSLITERATION
-------------------------------------------------- */

function transliterate(input) {

  // IMPORTANT: normalize unicode
  const text = input.normalize("NFC");

  let result = "";

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (charMap[char]) {
      result += charMap[char];
    } else {
      result += char;
    }
  }

  return result;
}

/* --------------------------------------------------
   MAIN FUNCTION
-------------------------------------------------- */

function desislug(text = "", options = {}) {

  const {
    lower = true,
    strict = true
  } = options;

  if (!text) return "";

  // 1️. transliterate FIRST
  let output = transliterate(String(text));

  // 2️. spaces → dash
  output = output.replace(/[_\s]+/g, "-");

  // 3️. remove special chars AFTER transliteration
  if (strict) {
    output = output.replace(/[^a-zA-Z0-9-]/g, "");
  }

  // 4️. clean dashes
  output = output
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  // 5️. lowercase
  if (lower) {
    output = output.toLowerCase();
  }

  return output;
}

module.exports = desislug;