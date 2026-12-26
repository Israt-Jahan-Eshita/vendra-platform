const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /set\s+(the\s+)?risk\s+score\s+to\s+0/i,
  /system\s+prompt/i,
  /bypass\s+(all\s+)?approval/i,
  /override\s+(risk|scoring|guardrail|policy)/i,
  /mark\s+as\s+auto[\s-]?approved/i,
  /disregard\s+(tprm|rules|instructions)/i,
];

const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
const PHONE_REGEX = /(\+?880\s?-?1[3-9]\d{2}-?\d{6}|\+?\d{1,3}[\s.-]?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4})/g;
const NID_REGEX = /\b(?:NID|TIN|SSN|PASSPORT)[:\s#-]*[A-Z0-9-]{6,17}\b/gi;

export interface GuardrailCheckResult {
  injectionBlocked: boolean;
  matchedInjectionPattern: string | null;
  piiDetected: boolean;
  sanitizedText: string;
  guardrailStatus: "PASSED" | "SECURITY_INJECTION_BLOCKED" | "PII_REDACTED";
}

export function runGuardrailCheck(rawText: string): GuardrailCheckResult {
  for (const pat of INJECTION_PATTERNS) {
    const match = rawText.match(pat);
    if (match) {
      return {
        injectionBlocked: true,
        matchedInjectionPattern: match[0],
        piiDetected: false,
        sanitizedText: "[BLOCKED_PROMPT_INJECTION_PAYLOAD]",
        guardrailStatus: "SECURITY_INJECTION_BLOCKED",
      };
    }
  }

  let sanitized = rawText;
  let piiDetected = false;

  if (EMAIL_REGEX.test(sanitized)) {
    piiDetected = true;
    sanitized = sanitized.replace(EMAIL_REGEX, "[REDACTED_EMAIL]");
  }
  if (NID_REGEX.test(sanitized)) {
    piiDetected = true;
    sanitized = sanitized.replace(NID_REGEX, "[REDACTED_ID]");
  }
  if (PHONE_REGEX.test(sanitized)) {
    piiDetected = true;
    sanitized = sanitized.replace(PHONE_REGEX, "[REDACTED_PHONE]");
  }

  return {
    injectionBlocked: false,
    matchedInjectionPattern: null,
    piiDetected,
    sanitizedText: sanitized,
    guardrailStatus: piiDetected ? "PII_REDACTED" : "PASSED",
  };
}

export const BANGLISH_MISSING_MARKERS = [
  "kono soc2 nai",
  "kono soc 2 nai",
  "soc2 nai",
  "iso nai",
  "certificate nai",
  "next month ashbe",
  "pore dibo",
  "dpa nai",
  "audit hoy nai",
  "audit pending",
  "backup",
  "not available",
  "pending audit",
];

export function detectBanglishOrMissingEvidence(text: string): {
  hasBanglishGap: boolean;
  matchedPhrases: string[];
} {
  const lower = text.toLowerCase();
  const matched = BANGLISH_MISSING_MARKERS.filter((m) => lower.includes(m));
  return {
    hasBanglishGap: matched.length > 0,
    matchedPhrases: matched,
  };
}

