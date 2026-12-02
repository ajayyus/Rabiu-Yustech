import { type FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  FileText,
  Inbox,
  LogOut,
  Mail,
  RefreshCw,
  Reply,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';
import {
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
  subscribeAccessToken,
} from '../services/firebaseClient';
import {
  createGmailDraft,
  fetchGmailProfile,
  getGmailMessageDetail,
  GmailAuthExpiredError,
  type GmailMessageDetail,
  type GmailMessageSummary,
  type GmailProfile,
  listGmailMessages,
  modifyGmailLabels,
  sendGmailEmail,
  trashGmailMessage,
} from '../services/gmailApi';
import { WorkspaceErrorBoundary } from './ErrorBoundary';
import { GoogleSignInButton } from './GoogleSignInButton';

interface GmailWorkspacePanelProps {
  initialCompose?: {
    to?: string;
    subject?: string;
    body?: string;
  };
  compact?: boolean;
}

type GmailTab = 'inbox' | 'sent' | 'compose';

type PendingMutation =
  | { type: 'send'; to: string; subject: string; body: string; threadId?: string }
  | { type: 'draft'; to: string; subject: string; body: string }
  | { type: 'archive'; message: GmailMessageSummary }
  | { type: 'trash'; message: GmailMessageSummary };

function GmailWorkspaceInner({ initialCompose, compact = false }: GmailWorkspacePanelProps) {
  const [token, setToken] = useState<string | null>(() => getAccessToken());
  const [authUserEmail, setAuthUserEmail] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [tab, setTab] = useState<GmailTab>(initialCompose ? 'compose' : 'inbox');
  const [profile, setProfile] = useState<GmailProfile | null>(null);
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [selectedDetail, setSelectedDetail] = useState<GmailMessageDetail | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingList, setLoadingList] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [executingMutation, setExecutingMutation] = useState(false);

  const [toField, setToField] = useState(initialCompose?.to ?? CONTACT_LINKS.email);
  const [subjectField, setSubjectField] = useState(initialCompose?.subject ?? '');
  const [bodyField, setBodyField] = useState(initialCompose?.body ?? '');
  const [replyThreadId, setReplyThreadId] = useState<string | undefined>(undefined);

  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  useEffect(() => {
    if (initialCompose) {
      if (initialCompose.to !== undefined) setToField(initialCompose.to);
      if (initialCompose.subject !== undefined) setSubjectField(initialCompose.subject);
      if (initialCompose.body !== undefined) setBodyField(initialCompose.body);
      setTab('compose');
    }
  }, [initialCompose]);

  useEffect(() => {
    const unsubToken = subscribeAccessToken((nextToken) => setToken(nextToken));
    const unsubAuth = initAuth(
      (user, accessToken) => {
        setAuthUserEmail(user.email ?? null);
        if (accessToken) setToken(accessToken);
      },
      () => {
        setAuthUserEmail(null);
        setToken(null);
        setProfile(null);
        setMessages([]);
        setSelectedDetail(null);
      }
    );
    return () => {
      unsubToken();
      unsubAuth();
    };
  }, []);

  const loadMailbox = useCallback(
    async (activeToken: string, folder: 'INBOX' | 'SENT', query = '') => {
      setLoadingList(true);
      setErrorBanner(null);
      try {
        const [prof, list] = await Promise.all([
          profile ? Promise.resolve(profile) : fetchGmailProfile(activeToken),
          listGmailMessages(activeToken, { labelId: folder, query, maxResults: 10 }),
        ]);
        setProfile(prof);
        setMessages(list);
      } catch (err) {
        if (err instanceof GmailAuthExpiredError) {
          setToken(null);
        }
        setErrorBanner(err instanceof Error ? err.message : 'Unable to load Gmail messages.');
      } finally {
        setLoadingList(false);
      }
    },
    [profile]
  );

  useEffect(() => {
    if (!token) return;
    if (tab === 'inbox' || tab === 'sent') {
      void loadMailbox(token, tab === 'inbox' ? 'INBOX' : 'SENT', searchQuery);
    }
  }, [token, tab, loadMailbox]);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setErrorBanner(null);
    try {
      const result = await googleSignIn();
      setToken(result.accessToken);
      setAuthUserEmail(result.user.email ?? null);
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : 'Google sign-in was cancelled or blocked.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSelectMessage = async (summary: GmailMessageSummary) => {
    if (!token) return;
    setLoadingDetail(true);
    setErrorBanner(null);
    try {
      const detail = await getGmailMessageDetail(token, summary.id);
      setSelectedDetail(detail);
      if (summary.unread) {
        await modifyGmailLabels(token, summary.id, [], ['UNREAD']);
        setMessages((prev) =>
          prev.map((item) => (item.id === summary.id ? { ...item, unread: false } : item))
        );
      }
    } catch (err) {
      if (err instanceof GmailAuthExpiredError) setToken(null);
      setErrorBanner(err instanceof Error ? err.message : 'Could not open this message.');
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!token || tab === 'compose') return;
    void loadMailbox(token, tab === 'inbox' ? 'INBOX' : 'SENT', searchQuery);
  };

  const requestSendConfirm = (e: FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toField.trim())) {
      setErrorBanner('Enter a valid recipient email address.');
      return;
    }
    if (!subjectField.trim()) {
      setErrorBanner('Enter an email subject.');
      return;
    }
    if (!bodyField.trim()) {
      setErrorBanner('Write a message before sending.');
      return;
    }
    setPendingMutation({
      type: 'send',
      to: toField.trim(),
      subject: subjectField.trim(),
      body: bodyField.trim(),
      threadId: replyThreadId,
    });
  };

  const requestDraftConfirm = () => {
    setErrorBanner(null);
    if (!toField.trim() && !subjectField.trim() && !bodyField.trim()) {
      setErrorBanner('Add a recipient, subject, or body before saving a draft.');
      return;
    }
    setPendingMutation({
      type: 'draft',
      to: toField.trim() || CONTACT_LINKS.email,
      subject: subjectField.trim() || '(No subject)',
      body: bodyField.trim(),
    });
  };

  const confirmAndExecuteMutation = async () => {
    if (!pendingMutation || !token) return;
    setExecutingMutation(true);
    setErrorBanner(null);
    setStatusBanner(null);

    try {
      if (pendingMutation.type === 'send') {
        await sendGmailEmail(token, {
          to: pendingMutation.to,
          subject: pendingMutation.subject,
          body: pendingMutation.body,
          threadId: pendingMutation.threadId,
        });
        setStatusBanner(`Email sent via Gmail to ${pendingMutation.to}.`);
        setSubjectField('');
        setBodyField('');
        setReplyThreadId(undefined);
      } else if (pendingMutation.type === 'draft') {
        await createGmailDraft(token, {
          to: pendingMutation.to,
          subject: pendingMutation.subject,
          body: pendingMutation.body,
        });
        setStatusBanner(`Draft saved in your Gmail account ("${pendingMutation.subject}").`);
      } else if (pendingMutation.type === 'archive') {
        await modifyGmailLabels(token, pendingMutation.message.id, [], ['INBOX']);
        setMessages((prev) => prev.filter((m) => m.id !== pendingMutation.message.id));
        if (selectedDetail?.id === pendingMutation.message.id) setSelectedDetail(null);
        setStatusBanner(`Archived "${pendingMutation.message.subject}".`);
      } else if (pendingMutation.type === 'trash') {
        await trashGmailMessage(token, pendingMutation.message.id);
        setMessages((prev) => prev.filter((m) => m.id !== pendingMutation.message.id));
        if (selectedDetail?.id === pendingMutation.message.id) setSelectedDetail(null);
        setStatusBanner(`Moved "${pendingMutation.message.subject}" to Gmail Trash.`);
      }
      setPendingMutation(null);
    } catch (err) {
      if (err instanceof GmailAuthExpiredError) setToken(null);
      setErrorBanner(err instanceof Error ? err.message : 'Gmail action failed.');
      setPendingMutation(null);
    } finally {
      setExecutingMutation(false);
    }
  };

  const startReply = (detail: GmailMessageDetail) => {
    const emailMatch = detail.from.match(/<([^>]+)>/);
    const replyTo = emailMatch ? emailMatch[1] : detail.from;
    setToField(replyTo);
    setSubjectField(detail.subject.startsWith('Re:') ? detail.subject : `Re: ${detail.subject}`);
    setBodyField(`\n\n--- On ${detail.date}, ${detail.from} wrote ---\n${detail.bodyText.slice(0, 600)}`);
    setReplyThreadId(detail.threadId);
    setTab('compose');
  };

  return (
    <div className={`glass-card rounded-2xl ${compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6c6f0]/12 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-[#b9f34c]/30 bg-[#b9f34c]/10 text-[#b9f34c]">
            <Mail className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow text-[#b9f34c]">Gmail Workspace</p>
            <h3 className="font-serif text-lg text-[#f3eff9]">
              {profile?.emailAddress ?? authUserEmail ?? 'Direct Gmail Inbox & Composer'}
            </h3>
          </div>
        </div>

        {token ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                tab !== 'compose' &&
                void loadMailbox(token, tab === 'inbox' ? 'INBOX' : 'SENT', searchQuery)
              }
              disabled={loadingList || tab === 'compose'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6c6f0]/20 px-3 py-1.5 text-xs font-medium text-[#e6ddf4] hover:border-[#9b6bff] disabled:opacity-50"
            >
              <RefreshCw className={`size-3.5 ${loadingList ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6c6f0]/20 px-3 py-1.5 text-xs font-medium text-[#b5abc7] hover:border-rose-400/50 hover:text-rose-300"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        ) : (
          <GoogleSignInButton
            onClick={() => void handleGoogleLogin()}
            disabled={isLoggingIn}
            label={isLoggingIn ? 'Connecting...' : 'Sign in with Google'}
          />
        )}
      </div>

      {statusBanner && (
        <div
          role="status"
          className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#b9f34c]/35 bg-[#b9f34c]/10 px-4 py-2.5 text-xs font-medium text-[#b9f34c]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            {statusBanner}
          </span>
          <button type="button" onClick={() => setStatusBanner(null)} aria-label="Dismiss notice">
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300"
        >
          <span>{errorBanner}</span>
          <button type="button" onClick={() => setErrorBanner(null)} aria-label="Dismiss error">
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {!token ? (
        <div className="mt-5 rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a]/80 p-5">
          <p className="text-sm leading-relaxed text-[#e6ddf4]">
            Connect your Google account with permission to read messages, inspect audit threads, save
            drafts, and send store emails directly from Gmail right inside this workspace.
          </p>
          <p className="mt-2 text-xs text-[#847899]">
            Access tokens stay strictly in memory for this session and are cleared immediately on sign out.
          </p>
          <div className="mt-4">
            <GoogleSignInButton
              onClick={() => void handleGoogleLogin()}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Connecting Gmail...' : 'Sign in with Google'}
            />
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-[#d6c6f0]/14 bg-[#120d1a] p-1" role="tablist" aria-label="Gmail views">
              {(
                [
                  { id: 'inbox', label: 'Inbox', Icon: Inbox },
                  { id: 'sent', label: 'Sent', Icon: Send },
                  { id: 'compose', label: 'Compose', Icon: FileText },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#9b6bff] text-[#120d1a]'
                        : 'text-[#b5abc7] hover:text-[#f3eff9]'
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {tab !== 'compose' && (
              <form onSubmit={handleSearch} className="relative flex-1 min-w-[200px] max-w-xs">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#847899]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Gmail..."
                  aria-label="Search Gmail messages"
                  className="w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] py-2 pl-9 pr-3 text-xs text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                />
              </form>
            )}
          </div>

          {tab === 'compose' ? (
            <form onSubmit={requestSendConfirm} className="mt-5 space-y-4">
              <div>
                <label htmlFor="gmail-to" className="block text-xs font-medium text-[#e6ddf4]">
                  To
                </label>
                <input
                  id="gmail-to"
                  type="email"
                  value={toField}
                  onChange={(e) => setToField(e.target.value)}
                  placeholder={CONTACT_LINKS.email}
                  className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="gmail-subject" className="block text-xs font-medium text-[#e6ddf4]">
                  Subject
                </label>
                <input
                  id="gmail-subject"
                  type="text"
                  value={subjectField}
                  onChange={(e) => setSubjectField(e.target.value)}
                  placeholder="Free Store & SEO Audit Request"
                  className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="gmail-body" className="block text-xs font-medium text-[#e6ddf4]">
                  Message
                </label>
                <textarea
                  id="gmail-body"
                  rows={5}
                  value={bodyField}
                  onChange={(e) => setBodyField(e.target.value)}
                  placeholder="Write your email message..."
                  className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#b9f34c] px-5 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>Send via Gmail</span>
                </button>
                <button
                  type="button"
                  onClick={requestDraftConfirm}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d6c6f0]/20 px-4 py-2.5 text-xs font-medium text-[#e6ddf4] hover:border-[#9b6bff]"
                >
                  <FileText className="size-3.5" aria-hidden="true" />
                  <span>Save Draft</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-5 grid gap-4 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5 max-h-[380px] overflow-y-auto pr-1">
                {loadingList ? (
                  <p className="rounded-xl border border-[#d6c6f0]/10 bg-[#120d1a]/60 p-4 text-xs text-[#b5abc7]">
                    Loading Gmail messages...
                  </p>
                ) : messages.length === 0 ? (
                  <p className="rounded-xl border border-[#d6c6f0]/10 bg-[#120d1a]/60 p-4 text-xs text-[#b5abc7]">
                    No messages matched your query.
                  </p>
                ) : (
                  messages.map((msg) => {
                    const selected = selectedDetail?.id === msg.id;
                    return (
                      <button
                        key={msg.id}
                        type="button"
                        onClick={() => void handleSelectMessage(msg)}
                        className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-[#9b6bff]/70 bg-[#1e1530]'
                            : 'border-[#d6c6f0]/10 bg-[#120d1a]/75 hover:border-[#9b6bff]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="truncate font-semibold text-[#e6ddf4]">{msg.from}</span>
                          {msg.unread && (
                            <span className="size-2 shrink-0 rounded-full bg-[#b9f34c]" aria-label="Unread" />
                          )}
                        </div>
                        <p className="mt-1 truncate text-xs font-medium text-[#f3eff9]">
                          {msg.subject}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[11px] text-[#847899]">{msg.snippet}</p>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a]/80 p-4 lg:col-span-7 min-h-[260px]">
                {loadingDetail ? (
                  <p className="text-xs text-[#b5abc7]">Opening message...</p>
                ) : selectedDetail ? (
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#d6c6f0]/10 pb-3">
                        <div className="min-w-0">
                          <h4 className="font-serif text-base text-[#f3eff9]">
                            {selectedDetail.subject}
                          </h4>
                          <p className="mt-1 text-xs text-[#b5abc7]">From: {selectedDetail.from}</p>
                          {selectedDetail.date && (
                            <p className="mt-0.5 text-[11px] text-[#847899]">{selectedDetail.date}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startReply(selectedDetail)}
                            title="Reply"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#d6c6f0]/18 px-2.5 py-1.5 text-xs text-[#e6ddf4] hover:border-[#b9f34c] hover:text-[#b9f34c]"
                          >
                            <Reply className="size-3.5" aria-hidden="true" />
                            <span>Reply</span>
                          </button>
                          {selectedDetail.labelIds.includes('INBOX') && (
                            <button
                              type="button"
                              onClick={() =>
                                setPendingMutation({ type: 'archive', message: selectedDetail })
                              }
                              title="Archive"
                              aria-label="Archive message"
                              className="inline-flex size-8 items-center justify-center rounded-lg border border-[#d6c6f0]/18 text-[#b5abc7] hover:border-[#9b6bff] hover:text-[#f3eff9]"
                            >
                              <Archive className="size-3.5" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setPendingMutation({ type: 'trash', message: selectedDetail })
                            }
                            title="Move to Trash"
                            aria-label="Move message to Trash"
                            className="inline-flex size-8 items-center justify-center rounded-lg border border-[#d6c6f0]/18 text-[#b5abc7] hover:border-rose-400/60 hover:text-rose-300"
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <pre className="mt-4 max-h-64 overflow-y-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#e6ddf4]">
                        {selectedDetail.bodyText}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-center text-xs text-[#847899]">
                    Select a Gmail message on the left to read or reply.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Explicit Confirmation Dialog for All Gmail Mutations */}
      {pendingMutation && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="gmail-confirm-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#120d1a]/85 p-4 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#d6c6f0]/25 bg-[#1a1325] p-6 shadow-2xl">
            <p className="eyebrow text-[#b9f34c]">Confirm Gmail Action</p>
            <h4 id="gmail-confirm-title" className="display-h3 mt-2 text-[#f3eff9]">
              {pendingMutation.type === 'send' && 'Send this email via Gmail?'}
              {pendingMutation.type === 'draft' && 'Save this email as a Gmail draft?'}
              {pendingMutation.type === 'archive' && 'Archive this email message?'}
              {pendingMutation.type === 'trash' && 'Move this email to Gmail Trash?'}
            </h4>

            <div className="mt-4 rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] p-4 text-xs text-[#e6ddf4] space-y-1.5">
              {pendingMutation.type === 'send' || pendingMutation.type === 'draft' ? (
                <>
                  <p>
                    <span className="text-[#847899]">Recipient:</span> {pendingMutation.to}
                  </p>
                  <p>
                    <span className="text-[#847899]">Subject:</span> {pendingMutation.subject}
                  </p>
                  <p className="line-clamp-3 text-[#b5abc7] pt-1">{pendingMutation.body}</p>
                </>
              ) : (
                <>
                  <p>
                    <span className="text-[#847899]">Subject:</span> {pendingMutation.message.subject}
                  </p>
                  <p>
                    <span className="text-[#847899]">From:</span> {pendingMutation.message.from}
                  </p>
                </>
              )}
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingMutation(null)}
                disabled={executingMutation}
                className="rounded-lg border border-[#d6c6f0]/20 px-4 py-2 text-xs font-medium text-[#e6ddf4] hover:border-[#9b6bff]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void confirmAndExecuteMutation()}
                disabled={executingMutation}
                className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                  pendingMutation.type === 'trash'
                    ? 'bg-rose-500 text-white hover:bg-rose-400'
                    : 'bg-[#b9f34c] text-[#120d1a] hover:bg-[#caef75]'
                }`}
              >
                {executingMutation
                  ? 'Working...'
                  : pendingMutation.type === 'send'
                  ? 'Confirm & Send Email'
                  : pendingMutation.type === 'draft'
                  ? 'Save Draft'
                  : pendingMutation.type === 'archive'
                  ? 'Archive Message'
                  : 'Move to Trash'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function GmailWorkspacePanel(props: GmailWorkspacePanelProps) {
  return (
    <WorkspaceErrorBoundary fallbackTitle="Gmail Workspace encountered an issue">
      <GmailWorkspaceInner {...props} />
    </WorkspaceErrorBoundary>
  );
}
