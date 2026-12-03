export type Workspace = {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  icon: string | null;
  model: string;
  createdAt: string;
  updatedAt: string;
};

export type WorkspaceListItem = Pick<
  Workspace,
  "id" | "title" | "description" | "icon" | "createdAt"
> & { sourceCount?: number };

export type SourceType = "text" | "markdown" | "pdf" | "website" | "yt_url";
export type SourceStatus = "pending" | "processing" | "failed" | "ready";

export type SourceMetadata = {
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  publicId?: string;
  resourceType?: "raw" | "image";
  importedFrom?: string;
  videoId?: string;
  processingError?: string;
  chunkCount?: number;
  pageCount?: number;
  indexedAt?: string;
  [key: string]: unknown;
};

export type Source = {
  id: string;
  workspaceId: string;
  sourceType: SourceType;
  title: string;
  content: string | null;
  url: string | null;
  status: SourceStatus;
  metadata: SourceMetadata;
  createdAt: string;
  updatedAt: string;
};

export type SourceListItem = Pick<
  Source,
  "id" | "workspaceId" | "sourceType" | "title" | "status" | "createdAt"
> & {
  processingError: string | null;
  captionLanguage?: string | null;
  captionAuto?: boolean | null;
};

export type SourcesPagination = {
  total: number;
  readyCount: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type SourcesPage = {
  sources: SourceListItem[];
  pagination: SourcesPagination;
};

type WorkspaceCitation = {
  number: number;
  sourceId: string;
  title: string;
  sourceType: SourceType;
  url: string | null;
  chunkIndex: number;
  excerpt: string;
  score?: number;
  page?: number;
  startSeconds?: number;
};

type WebCitation = {
  number: number;
  title: string;
  sourceType: "web";
  url: string;
  excerpt: string;
  score?: number;
};

export type ConversationCitation = WorkspaceCitation | WebCitation;

export type StreamCitation = {
  number: number;
  sourceId: string | null;
  title: string;
  sourceType: SourceType | "web";
  url: string | null;
  chunkIndex: number | null;
  excerpt: string;
  score?: number;
  page?: number;
  startSeconds?: number;
};

export type ConversationMessage = {
  id: string;
  conversationId: string;
  sequence: number;
  role: "user" | "assistant";
  content: string;
  sources: ConversationCitation[];
  createdAt: string;
};

export type Conversation = {
  id: string;
  workspaceId: string;
  title: string | null;
  summary: string | null;
  summaryMessageCount: number;
  summarizedAt: string | null;
  createdAt: string;
  updatedAt: string;
  messages?: ConversationMessage[];
};

export type ConversationListItem = Pick<
  Conversation,
  "id" | "title" | "updatedAt"
>;
