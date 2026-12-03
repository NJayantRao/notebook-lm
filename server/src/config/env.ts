import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const optionalApiKey = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().min(1).optional()
);

const parseBoolean = (value: unknown): unknown => {
  if (value === "" || value === undefined) return undefined;
  if (value === true || value === "1" || value === "true") return true;
  if (value === false || value === "0" || value === "false") return false;
  return value;
};

const optionalBoolean = z.preprocess(parseBoolean, z.boolean().optional());

const booleanWithDefault = (defaultValue: boolean) =>
  z.preprocess(parseBoolean, z.boolean().default(defaultValue));

const optionalUrl = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.url().optional()
);

const captionLanguageList = z.preprocess(
  (value) => {
    if (value === "" || value === undefined) return undefined;
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim().toLowerCase()).filter(Boolean);
    }
    if (typeof value !== "string") return value;
    return value
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
  },
  z
    .array(
      z
        .string()
        .regex(
          /^[a-z]{2,3}$/,
          "Language codes must be 2-3 letter base codes, such as en or hi."
        )
    )
    .min(1)
    .default(["en", "hi"])
);

const envSchema = z.object({
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).optional(),
  PORT: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.coerce.number().int().positive().default(5000)
  ),
  DATABASE_URL: z.url(),
  CLIENT_URL: z.url().default("http://localhost:3000"),
  BETTER_AUTH_SECRET: z.string().trim().min(32),
  BETTER_AUTH_URL: z.url().default("http://localhost:5000"),
  GOOGLE_CLIENT_ID: z.string().trim().min(1),
  GOOGLE_CLIENT_SECRET: z.string().trim().min(1),
  FIRECRAWL_API_KEY: z.string().trim().min(1),
  TAVILY_API_KEY: optionalApiKey,
  MEM0_API_KEY: optionalApiKey,
  OPENAI_API_KEY: optionalApiKey,
  GOOGLE_GENERATIVE_AI_API_KEY: optionalApiKey,
  CHAT_MODEL: optionalApiKey,
  ARTIFACT_MODEL_FAST: optionalApiKey,
  ARTIFACT_MODEL_STRONG: optionalApiKey,
  TTS_MODEL: optionalApiKey,
  TTS_VOICE_HOST_A: optionalApiKey,
  TTS_VOICE_HOST_B: optionalApiKey,
  MAX_ARTIFACT_CONTEXT_TOKENS: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().min(1000).default(90000)
  ),
  ARTIFACTS_PER_DAY: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().positive().default(20)
  ),
  PODCASTS_PER_DAY: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().positive().default(3)
  ),
  // Hard cap: a configured value above 300 is rejected instead of silently used.
  PODCAST_MAX_SECONDS: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().positive().max(300).default(300)
  ),
  PODCAST_WORDS_PER_MINUTE: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().positive().max(400).default(115)
  ),
  AUDIO_URL_TTL_SECONDS: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().min(60).default(3600)
  ),
  PINECONE_API_KEY: optionalApiKey,
  PINECONE_INDEX: optionalApiKey,
  AWS_ENDPOINT_URL_S3: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.url().optional()
  ),
  AWS_ACCESS_KEY_ID: optionalApiKey,
  AWS_SECRET_ACCESS_KEY: optionalApiKey,
  AWS_REGION: z.string().trim().min(1),
  S3_BUCKET: z.string().trim().min(1),
  S3_KEY_PREFIX: optionalApiKey,
  S3_FORCE_PATH_STYLE: optionalBoolean,
  S3_PUBLIC_BASE_URL: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.url().optional()
  ),
  INNGEST_DEV: optionalBoolean,
  INNGEST_SIGNING_KEY: optionalApiKey,
  INNGEST_EVENT_KEY: optionalApiKey,
  // Preferred caption languages, in order. Codes are base languages such as
  // en or hi so en-GB and hi-IN tracks both match.
  YOUTUBE_CAPTION_LANGS: captionLanguageList,
  YOUTUBE_ALLOW_OTHER_LANGS: booleanWithDefault(false),
  YOUTUBE_TIMEOUT_MS: z.preprocess(
    (value) => (value === "" || value === undefined ? undefined : value),
    z.coerce.number().int().positive().default(20000)
  ),
  YOUTUBE_PROXY_URL: optionalUrl,
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid environment configuration:\n${issues}`);
}

export const ENV = parsed.data;
