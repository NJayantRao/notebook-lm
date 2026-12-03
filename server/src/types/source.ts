export type SourceMetadata = Record<string, unknown> & {
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  storedFileName?: string;
  s3Key?: string;
  publicId?: string;
  resourceType?: "raw" | "image";
  importedFrom?: string;
  videoId?: string;
  processingError?: string;
  chunkCount?: number;
  pageCount?: number;
  transcriptStarts?: number[];
  captionLanguage?: string;
  captionAuto?: boolean;
  detectedScript?: "devanagari" | "latin" | "mixed" | "unknown";
  availableLanguages?: Array<{
    code: string;
    name: string;
    auto: boolean;
  }>;
  durationSeconds?: number;
  useVideoTitle?: boolean;
  indexedAt?: string;
};
