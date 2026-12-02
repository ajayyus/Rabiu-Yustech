import { clearAccessToken } from './firebaseClient';

const GMAIL_API_BASE = 'https://gmail.googleapis.com/gmail/v1/users/me';

export class GmailAuthExpiredError extends Error {
  constructor(message = 'Your Gmail session expired. Please sign in with Google again.') {
    super(message);
    this.name = 'GmailAuthExpiredError';
  }
}

export interface GmailProfile {
  emailAddress: string;
  messagesTotal?: number;
  threadsTotal?: number;
}

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  labelIds: string[];
  snippet: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  unread: boolean;
}

export interface GmailMessageDetail extends GmailMessageSummary {
  bodyText: string;
}

interface RawHeader {
  name: string;
  value: string;
}

interface RawPart {
  mimeType?: string;
  body?: { data?: string };
  parts?: RawPart[];
}

interface RawMessage {
  id: string;
  threadId: string;
  labelIds?: string[];
  snippet?: string;
  payload?: {
    mimeType?: string;
    headers?: RawHeader[];
    body?: { data?: string };
    parts?: RawPart[];
  };
}

async function gmailFetch<T>(
  path: string,
  token: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${GMAIL_API_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers ?? {}),
    },
  });

  if (response.status === 401) {
    clearAccessToken();
    throw new GmailAuthExpiredError();
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Gmail API error (${response.status}): ${text || response.statusText}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as T;
}

function getHeader(headers: RawHeader[] | undefined, name: string): string {
  if (!headers) return '';
  const match = headers.find((h) => h.name.toLowerCase() === name.toLowerCase());
  return match?.value ?? '';
}

function decodeBase64Url(data: string): string {
  try {
    const normalized = data.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return '';
  }
}

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractBodyText(payload?: RawMessage['payload']): string {
  if (!payload) return '';
  const findPart = (parts: RawPart[] | undefined, mime: string): string | null => {
    if (!parts) return null;
    for (const part of parts) {
      if (part.mimeType === mime && part.body?.data) {
        return decodeBase64Url(part.body.data);
      }
      if (part.parts) {
        const nested = findPart(part.parts, mime);
        if (nested) return nested;
      }
    }
    return null;
  };

  if (payload.mimeType === 'text/plain' && payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  const plain = findPart(payload.parts, 'text/plain');
  if (plain) return plain;

  if (payload.mimeType === 'text/html' && payload.body?.data) {
    return stripHtmlTags(decodeBase64Url(payload.body.data));
  }
  const html = findPart(payload.parts, 'text/html');
  if (html) return stripHtmlTags(html);

  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  return '';
}

function mapSummary(raw: RawMessage): GmailMessageSummary {
  const headers = raw.payload?.headers;
  const labelIds = raw.labelIds ?? [];
  return {
    id: raw.id,
    threadId: raw.threadId,
    labelIds,
    snippet: raw.snippet ?? '',
    subject: getHeader(headers, 'Subject') || '(No subject)',
    from: getHeader(headers, 'From') || 'Unknown sender',
    to: getHeader(headers, 'To') || '',
    date: getHeader(headers, 'Date') || '',
    unread: labelIds.includes('UNREAD'),
  };
}

export async function fetchGmailProfile(token: string): Promise<GmailProfile> {
  return gmailFetch<GmailProfile>('/profile', token);
}

export async function listGmailMessages(
  token: string,
  options: { query?: string; labelId?: string; maxResults?: number } = {}
): Promise<GmailMessageSummary[]> {
  const params = new URLSearchParams();
  params.set('maxResults', String(options.maxResults ?? 12));
  if (options.query?.trim()) {
    params.set('q', options.query.trim());
  }
  if (options.labelId && options.labelId !== 'ALL') {
    params.set('labelIds', options.labelId);
  }

  const list = await gmailFetch<{ messages?: { id: string }[] }>(
    `/messages?${params.toString()}`,
    token
  );
  const ids = list.messages ?? [];
  if (ids.length === 0) return [];

  const details = await Promise.all(
    ids.map((m) =>
      gmailFetch<RawMessage>(
        `/messages/${m.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Date`,
        token
      )
    )
  );
  return details.map(mapSummary);
}

export async function getGmailMessageDetail(
  token: string,
  id: string
): Promise<GmailMessageDetail> {
  const raw = await gmailFetch<RawMessage>(`/messages/${id}?format=full`, token);
  return {
    ...mapSummary(raw),
    bodyText: extractBodyText(raw.payload) || raw.snippet || '(Empty message body)',
  };
}

function buildMimeMessage(input: {
  to: string;
  subject: string;
  body: string;
  replyToMessageId?: string;
}): string {
  const cleanTo = input.to.replace(/[\r\n]/g, '').trim();
  const cleanSubject = input.subject.replace(/[\r\n]/g, '').trim();
  const lines = [
    `To: ${cleanTo}`,
    `Subject: ${cleanSubject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    input.body,
  ];
  return encodeBase64Url(lines.join('\r\n'));
}

export async function sendGmailEmail(
  token: string,
  input: { to: string; subject: string; body: string; threadId?: string }
): Promise<{ id: string; threadId: string }> {
  const raw = buildMimeMessage(input);
  return gmailFetch<{ id: string; threadId: string }>('/messages/send', token, {
    method: 'POST',
    body: JSON.stringify({
      raw,
      ...(input.threadId ? { threadId: input.threadId } : {}),
    }),
  });
}

export async function createGmailDraft(
  token: string,
  input: { to: string; subject: string; body: string }
): Promise<{ id: string }> {
  const raw = buildMimeMessage(input);
  return gmailFetch<{ id: string }>('/drafts', token, {
    method: 'POST',
    body: JSON.stringify({ message: { raw } }),
  });
}

export async function modifyGmailLabels(
  token: string,
  id: string,
  addLabelIds: string[],
  removeLabelIds: string[]
): Promise<void> {
  await gmailFetch(`/messages/${id}/modify`, token, {
    method: 'POST',
    body: JSON.stringify({ addLabelIds, removeLabelIds }),
  });
}

export async function trashGmailMessage(token: string, id: string): Promise<void> {
  await gmailFetch(`/messages/${id}/trash`, token, {
    method: 'POST',
  });
}
