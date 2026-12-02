import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  LogOut,
  Mail,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_LINKS, PORTRAIT_IMAGE } from '../data/portfolioData';
import {
  db,
  googleSignIn,
  handleFirestoreError,
  initAuth,
  isSpecialistUser,
  logout,
  OperationType,
  testFirestoreConnection,
} from '../services/firebaseClient';
import { WorkspaceErrorBoundary } from './ErrorBoundary';
import { GoogleSignInButton } from './GoogleSignInButton';
import { WhatsAppIcon } from './SocialIcons';

export interface LiveChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGmailCompose?: (prefill: { to?: string; subject?: string; body?: string }) => void;
}

interface ChatThreadDoc {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  storeUrl: string;
  topic: string;
  status: 'open' | 'whatsapp_handoff' | 'resolved';
  lastMessagePreview: string;
  messageCount: number;
  updatedAt?: Timestamp | null;
}

interface ChatMessageDoc {
  id: string;
  threadId: string;
  threadOwnerId: string;
  senderId: string;
  senderName: string;
  senderRole: 'visitor' | 'specialist';
  text: string;
  channel: 'web' | 'whatsapp_handoff';
  createdAt?: Timestamp | null;
}

const QUICK_TOPICS = [
  'Free Store & SEO Audit ($0)',
  'Rankings Page-5 to Top-3',
  'Turn Social Likes Into Sales',
] as const;

function LiveChatInner({ isOpen, onClose, onOpenGmailCompose }: LiveChatWidgetProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0]);
  const [storeUrlInput, setStoreUrlInput] = useState('');
  const [draftText, setDraftText] = useState('');
  const [sending, setSending] = useState(false);

  // Visitor own thread + Specialist multi-thread list
  const [visitorThread, setVisitorThread] = useState<ChatThreadDoc | null>(null);
  const [allThreads, setAllThreads] = useState<ChatThreadDoc[]>([]);
  const [activeAdminThreadId, setActiveAdminThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageDoc[]>([]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const specialist = isSpecialistUser(user);

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = initAuth(
      (signedInUser) => {
        setUser(signedInUser);
        setAuthReady(true);
      },
      () => {
        setUser(null);
        setAuthReady(true);
        setVisitorThread(null);
        setAllThreads([]);
        setMessages([]);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Listen to visitor's single thread or admin's all threads
  useEffect(() => {
    if (!isOpen || !authReady || !user) return;

    if (specialist) {
      const threadsPath = 'chatThreads';
      const q = query(collection(db, threadsPath), orderBy('updatedAt', 'desc'));
      return onSnapshot(
        q,
        (snapshot) => {
          const rows = snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatThreadDoc, 'id'>),
          }));
          setAllThreads(rows);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, threadsPath)
      );
    }

    const threadPath = `chatThreads/${user.uid}`;
    return onSnapshot(
      doc(db, 'chatThreads', user.uid),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as Omit<ChatThreadDoc, 'id'>;
          setVisitorThread({ id: snapshot.id, ...data });
          if (data.storeUrl && !storeUrlInput) setStoreUrlInput(data.storeUrl);
        } else {
          setVisitorThread(null);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, threadPath)
    );
  }, [isOpen, authReady, user, specialist]);

  const activeThreadId = specialist ? activeAdminThreadId : user?.uid ?? null;
  const activeThread = useMemo(() => {
    if (!activeThreadId) return null;
    if (specialist) {
      return allThreads.find((t) => t.id === activeThreadId) ?? null;
    }
    return visitorThread;
  }, [activeThreadId, specialist, allThreads, visitorThread]);

  // Listen to messages inside active thread
  useEffect(() => {
    if (!isOpen || !authReady || !user || !activeThreadId) {
      setMessages([]);
      return;
    }

    const messagesPath = `chatThreads/${activeThreadId}/messages`;
    const q = specialist
      ? query(collection(db, 'chatThreads', activeThreadId, 'messages'), orderBy('createdAt', 'asc'))
      : query(
          collection(db, 'chatThreads', activeThreadId, 'messages'),
          where('threadOwnerId', '==', user.uid)
        );

    return onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatMessageDoc, 'id'>),
          }))
          .sort((a, b) => {
            const ta = a.createdAt?.toMillis() ?? Number.MAX_SAFE_INTEGER;
            const tb = b.createdAt?.toMillis() ?? Number.MAX_SAFE_INTEGER;
            return ta - tb;
          });
        setMessages(rows);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, messagesPath)
    );
  }, [isOpen, authReady, user, specialist, activeThreadId]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, isOpen]);

  const handleSignIn = async () => {
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      await googleSignIn();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in with Google.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const ensureVisitorThreadExists = async (currentUser: User): Promise<ChatThreadDoc> => {
    if (visitorThread) return visitorThread;

    const threadRef = doc(db, 'chatThreads', currentUser.uid);
    const cleanName = (
      currentUser.displayName ||
      currentUser.email?.split('@')[0] ||
      'Store Owner'
    ).slice(0, 120);
    const cleanEmail = (currentUser.email || 'visitor@store.com').slice(0, 180);
    const cleanStore = storeUrlInput.trim().slice(0, 240);
    const cleanTopic = (selectedTopic || QUICK_TOPICS[0]).slice(0, 120);

    try {
      await setDoc(threadRef, {
        ownerId: currentUser.uid,
        ownerName: cleanName,
        ownerEmail: cleanEmail,
        storeUrl: cleanStore,
        topic: cleanTopic,
        status: 'open',
        lastMessagePreview: '',
        messageCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `chatThreads/${currentUser.uid}`);
    }

    return {
      id: currentUser.uid,
      ownerId: currentUser.uid,
      ownerName: cleanName,
      ownerEmail: cleanEmail,
      storeUrl: cleanStore,
      topic: cleanTopic,
      status: 'open',
      lastMessagePreview: '',
      messageCount: 0,
    };
  };

  const sendLiveMessage = async (
    textToSend: string,
    channel: 'web' | 'whatsapp_handoff' = 'web'
  ) => {
    if (!user || !activeThreadId) return;
    const cleanText = textToSend.trim().slice(0, 1500);
    if (!cleanText) return;

    setSending(true);
    try {
      const targetThread = specialist
        ? activeThread
        : await ensureVisitorThreadExists(user);
      if (!targetThread) return;

      const batch = writeBatch(db);
      const messageRef = doc(collection(db, 'chatThreads', targetThread.id, 'messages'));
      const threadRef = doc(db, 'chatThreads', targetThread.id);
      const nextCount = Math.min((targetThread.messageCount ?? 0) + 1, 10000);
      const senderName = (
        specialist
          ? 'Rabiu Yusuf'
          : user.displayName || user.email?.split('@')[0] || 'Store Owner'
      ).slice(0, 120);

      batch.set(messageRef, {
        threadId: targetThread.id,
        threadOwnerId: targetThread.ownerId,
        senderId: user.uid,
        senderName,
        senderRole: specialist ? 'specialist' : 'visitor',
        text: cleanText,
        channel,
        createdAt: serverTimestamp(),
      });

      if (specialist) {
        batch.update(threadRef, {
          status: channel === 'whatsapp_handoff' ? 'whatsapp_handoff' : targetThread.status === 'resolved' ? 'open' : targetThread.status,
          lastMessagePreview: cleanText.slice(0, 300),
          messageCount: nextCount,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.update(threadRef, {
          storeUrl: storeUrlInput.trim().slice(0, 240) || targetThread.storeUrl,
          topic: (selectedTopic || targetThread.topic).slice(0, 120),
          status: channel === 'whatsapp_handoff' ? 'whatsapp_handoff' : 'open',
          lastMessagePreview: cleanText.slice(0, 300),
          messageCount: nextCount,
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();
      if (channel === 'web') setDraftText('');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `chatThreads/${activeThreadId}/messages`);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draftText.trim() || sending) return;
    void sendLiveMessage(draftText, 'web');
  };

  const buildWhatsAppUrl = () => {
    const recentLines = messages
      .slice(-4)
      .map((m) => `${m.senderName}: ${m.text}`)
      .join(' | ');
    const summaryParts = [
      `Hi Rabiu, continuing our website chat`,
      user?.displayName ? `(${user.displayName})` : '',
      storeUrlInput ? `Store: ${storeUrlInput}` : activeThread?.storeUrl ? `Store: ${activeThread.storeUrl}` : '',
      `Topic: ${activeThread?.topic ?? selectedTopic}`,
      draftText.trim() ? `Message: ${draftText.trim()}` : '',
      recentLines ? `Recent chat: ${recentLines}` : '',
    ].filter(Boolean);

    return `${CONTACT_LINKS.whatsapp}?text=${encodeURIComponent(summaryParts.join(' · '))}`;
  };

  const handleContinueOnWhatsApp = async () => {
    const url = buildWhatsAppUrl();
    if (user && activeThreadId) {
      await sendLiveMessage(
        draftText.trim()
          ? `Moved conversation to WhatsApp: "${draftText.trim()}"`
          : 'Switched to direct WhatsApp conversation with Rabiu.',
        'whatsapp_handoff'
      );
      setDraftText('');
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleResolveThread = async () => {
    if (!specialist || !activeThread) return;
    try {
      const batch = writeBatch(db);
      batch.update(doc(db, 'chatThreads', activeThread.id), {
        status: 'resolved',
        lastMessagePreview: activeThread.lastMessagePreview,
        messageCount: activeThread.messageCount,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `chatThreads/${activeThread.id}`);
    }
  };

  if (!isOpen) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label="Rabiu Yustech Live Chat and WhatsApp Handoff"
      className="fixed bottom-20 right-4 z-[60] flex max-h-[80vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-[#d6c6f0]/25 bg-[#171022] shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:bottom-24 sm:right-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#d6c6f0]/14 bg-[#120d1a] px-4 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          {specialist && activeAdminThreadId && (
            <button
              type="button"
              onClick={() => setActiveAdminThreadId(null)}
              aria-label="Back to visitor conversations"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#d6c6f0]/20 text-[#e6ddf4] hover:border-[#b9f34c]"
            >
              <ArrowLeft className="size-4" />
            </button>
          )}
          <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-[#b9f34c]/60">
            <img
              src={PORTRAIT_IMAGE}
              alt="Rabiu Yusuf"
              width={36}
              height={36}
              className="h-full w-full object-cover object-top"
            />
            <span
              className="absolute bottom-0 right-0 size-2.5 rounded-full border border-[#120d1a] bg-[#b9f34c]"
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-serif text-sm font-semibold text-[#f3eff9]">
              {specialist
                ? activeThread
                  ? activeThread.ownerName
                  : 'Specialist Live Inbox'
                : 'Rabiu Yusuf · Live Chat'}
            </p>
            <p className="truncate text-[11px] text-[#b9f34c]">
              {specialist
                ? activeThread
                  ? activeThread.storeUrl || activeThread.ownerEmail
                  : `${allThreads.length} client thread${allThreads.length === 1 ? '' : 's'}`
                : 'Website live chat + instant WhatsApp handoff'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {user && (
            <button
              type="button"
              onClick={() => void logout()}
              title="Sign out"
              aria-label="Sign out of live chat"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-[#d6c6f0]/16 text-[#b5abc7] hover:border-rose-400/50 hover:text-rose-300"
            >
              <LogOut className="size-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close live chat"
            className="inline-flex size-8 items-center justify-center rounded-lg border border-[#d6c6f0]/16 text-[#b5abc7] hover:border-[#9b6bff] hover:text-[#f3eff9]"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      {!user ? (
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <div className="rounded-xl border border-[#d6c6f0]/14 bg-[#120d1a]/85 p-4">
            <p className="text-xs font-semibold text-[#b9f34c]">Welcome to Rabiu Yustech</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#e6ddf4]">
              Chat right here on the website or jump straight into WhatsApp with your store link
              already filled in.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b6bff]">
              1. Pick a topic
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((t) => {
                const active = selectedTopic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTopic(t)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-[#b9f34c] bg-[#b9f34c] text-[#120d1a]'
                        : 'border-[#d6c6f0]/16 bg-[#120d1a] text-[#e6ddf4] hover:border-[#9b6bff]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <input
              type="text"
              value={storeUrlInput}
              onChange={(e) => setStoreUrlInput(e.target.value)}
              placeholder="Your store URL (optional, e.g. myshop.com)"
              aria-label="Store URL"
              className="w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3 py-2 text-xs text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
            />
            <textarea
              rows={2}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Type a quick question for Rabiu..."
              aria-label="Quick question for WhatsApp"
              className="w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3 py-2 text-xs text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
            />
          </div>

          {authError && (
            <p role="alert" className="text-xs text-rose-300">
              {authError}
            </p>
          )}

          <div className="space-y-2.5 pt-1">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#b9f34c] px-4 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
            >
              <WhatsAppIcon className="size-4" />
              <span>Chat on WhatsApp Now</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#d6c6f0]/12" />
              <span className="mx-2 text-[10px] uppercase tracking-wider text-[#847899]">
                or chat live on site
              </span>
              <div className="flex-grow border-t border-[#d6c6f0]/12" />
            </div>

            <GoogleSignInButton
              onClick={() => void handleSignIn()}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Connecting...' : 'Sign in with Google'}
              className="w-full"
            />
          </div>
        </div>
      ) : specialist && !activeAdminThreadId ? (
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {allThreads.length === 0 ? (
            <div className="rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a]/75 p-5 text-center text-xs text-[#b5abc7]">
              No live website chat threads yet. When visitors message on the site, they appear here in real time.
            </div>
          ) : (
            allThreads.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveAdminThreadId(t.id)}
                className="w-full rounded-xl border border-[#d6c6f0]/14 bg-[#120d1a]/85 p-3.5 text-left transition-colors hover:border-[#b9f34c]/60"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#f3eff9]">{t.ownerName}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                      t.status === 'whatsapp_handoff'
                        ? 'bg-[#b9f34c]/15 text-[#b9f34c]'
                        : t.status === 'resolved'
                        ? 'bg-[#2a203b] text-[#b5abc7]'
                        : 'bg-[#9b6bff]/20 text-[#9b6bff]'
                    }`}
                  >
                    {t.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] text-[#b9f34c]">
                  {t.topic} {t.storeUrl ? `· ${t.storeUrl}` : ''}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#b5abc7]">
                  {t.lastMessagePreview || 'Conversation opened'}
                </p>
              </button>
            ))
          )}
        </div>
      ) : (
        <>
          {/* Active Thread Context Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d6c6f0]/10 bg-[#1a1325] px-4 py-2 text-[11px] text-[#b5abc7]">
            <span className="truncate">
              Topic: <strong className="text-[#e6ddf4]">{activeThread?.topic ?? selectedTopic}</strong>
            </span>
            <div className="flex items-center gap-2">
              {specialist && activeThread && onOpenGmailCompose && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenGmailCompose({
                      to: activeThread.ownerEmail,
                      subject: `Re: ${activeThread.topic} — Rabiu Yustech`,
                      body: `Hi ${activeThread.ownerName},\n\nFollowing up from our live website chat regarding ${
                        activeThread.storeUrl || 'your store'
                      }:\n\n`,
                    });
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 rounded border border-[#d6c6f0]/20 px-2 py-0.5 text-[11px] text-[#e6ddf4] hover:border-[#9b6bff]"
                >
                  <Mail className="size-3" aria-hidden="true" />
                  <span>Gmail</span>
                </button>
              )}
              {specialist && activeThread && activeThread.status !== 'resolved' && (
                <button
                  type="button"
                  onClick={() => void handleResolveThread()}
                  className="inline-flex items-center gap-1 rounded border border-[#b9f34c]/30 px-2 py-0.5 text-[11px] text-[#b9f34c] hover:bg-[#b9f34c]/15"
                >
                  <CheckCircle2 className="size-3" aria-hidden="true" />
                  <span>Resolve</span>
                </button>
              )}
            </div>
          </div>

          {!specialist && !visitorThread && (
            <div className="border-b border-[#d6c6f0]/10 bg-[#120d1a]/60 px-4 py-2">
              <input
                type="text"
                value={storeUrlInput}
                onChange={(e) => setStoreUrlInput(e.target.value)}
                placeholder="Store URL (optional, e.g. mystore.com)"
                aria-label="Store URL"
                className="w-full rounded-lg border border-[#d6c6f0]/14 bg-[#120d1a] px-3 py-1.5 text-xs text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
              />
            </div>
          )}

          {/* Real-Time Message Feed */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 min-h-[220px] max-h-[340px]">
            {messages.length === 0 ? (
              <div className="rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a]/70 p-4 text-xs leading-relaxed text-[#b5abc7]">
                <p className="font-semibold text-[#f3eff9]">
                  Connected as {user.displayName || user.email}
                </p>
                <p className="mt-1">
                  Send your store question below—your messages sync live with Rabiu&apos;s inbox and
                  can be transferred straight to WhatsApp anytime.
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isOwn = msg.senderId === user.uid;
                const isHandoff = msg.channel === 'whatsapp_handoff';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
                  >
                    <span className="mb-1 text-[10px] text-[#847899]">
                      {msg.senderName}
                      {msg.senderRole === 'specialist' ? ' · Specialist' : ''}
                    </span>
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        isHandoff
                          ? 'border border-[#b9f34c]/40 bg-[#b9f34c]/12 text-[#e6ddf4]'
                          : isOwn
                          ? 'bg-[#9b6bff] text-[#120d1a] font-medium'
                          : 'border border-[#d6c6f0]/14 bg-[#120d1a] text-[#f3eff9]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input + Direct WhatsApp Handoff Footer */}
          <div className="border-t border-[#d6c6f0]/14 bg-[#120d1a] p-3 space-y-2.5">
            {activeThread?.status === 'resolved' && !specialist ? (
              <p className="rounded-lg border border-[#d6c6f0]/15 bg-[#1a1325] px-3 py-2 text-center text-xs text-[#b5abc7]">
                This thread was marked resolved. Continue anytime on WhatsApp below.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Write a live message..."
                  aria-label="Live chat message"
                  className="flex-1 rounded-lg border border-[#d6c6f0]/16 bg-[#171022] px-3 py-2 text-xs text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!draftText.trim() || sending}
                  aria-label="Send live chat message"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#9b6bff] text-[#120d1a] transition-colors hover:bg-[#ae87ff] disabled:opacity-50"
                >
                  <Send className="size-4" />
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => void handleContinueOnWhatsApp()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#b9f34c]/45 bg-[#b9f34c]/12 px-3 py-2 text-xs font-semibold text-[#b9f34c] transition-colors hover:bg-[#b9f34c] hover:text-[#120d1a]"
            >
              <WhatsAppIcon className="size-3.5" />
              <span>Continue This Chat on WhatsApp</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </aside>
  );
}

export function LiveChatWidget(props: LiveChatWidgetProps) {
  return (
    <WorkspaceErrorBoundary fallbackTitle="Live Chat could not connect">
      <LiveChatInner {...props} />
    </WorkspaceErrorBoundary>
  );
}

export function LiveChatLauncher({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Close live chat' : 'Open live chat or WhatsApp'}
      className="fixed bottom-4 right-4 z-[60] inline-flex items-center gap-2.5 rounded-full border border-[#b9f34c]/70 bg-[#120d1a] px-4 py-3 text-xs font-semibold text-[#f3eff9] shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-colors hover:border-[#b9f34c] hover:bg-[#b9f34c] hover:text-[#120d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c] sm:bottom-6 sm:right-6"
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b9f34c] opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[#b9f34c]" />
      </span>
      <MessageSquare className="size-4 text-[#b9f34c] group-hover:text-current" aria-hidden="true" />
      <span>{isOpen ? 'Close Chat' : 'Live Chat · WhatsApp'}</span>
    </button>
  );
}
