import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Calendar,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Link as LinkIcon,
  ExternalLink,
  Check,
  X,
  Save,
  Sparkles,
  MessageSquarePlus,
  Bot,
} from 'lucide-react';
import { Avatar, timeAgo } from './Avatar.jsx';

const AI_QUICK_PROMPTS = [
  'Who can teach me Figma or Spanish?',
  'Build me a study plan for React',
  'Who needs help right now?',
  'Explain SQL window functions',
  'Draft a skill swap message',
];

function FormattedText({ text }) {
  const lines = String(text || '').split('\n');
  return (
    <div className="msg-bubble-pre">
      {lines.map((line, idx) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <React.Fragment key={idx}>
            {parts.map((part, pIdx) =>
              part.startsWith('**') && part.endsWith('**') ? (
                <strong key={pIdx}>{part.slice(2, -2)}</strong>
              ) : (
                <React.Fragment key={pIdx}>{part}</React.Fragment>
              ),
            )}
            {idx < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function ChatCollabView({
  currentStudent,
  students,
  threads,
  activeThreadId,
  setActiveThreadId,
  activeThread,
  exchanges,
  onSendMessage,
  onScheduleSession,
  onUpdateNotes,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onAddResource,
  onDeleteResource,
  onUpdateExchange,
  onStartChat,
  onViewStudent,
}) {
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [autoReplyDemo, setAutoReplyDemo] = useState(true);

  const [showScheduler, setShowScheduler] = useState(false);
  const [sessionWhen, setSessionWhen] = useState('');
  const [sessionMode, setSessionMode] = useState('Video Call');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [notesDraft, setNotesDraft] = useState('');
  const [notesDirty, setNotesDirty] = useState(false);

  const [resTitle, setResTitle] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [showNewChatPicker, setShowNewChatPicker] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (activeThread) {
      setNotesDraft(activeThread.shared_notes || '');
      setNotesDirty(false);
      setChatError('');
    }
  }, [activeThread?.id, activeThread?.shared_notes]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages?.length, activeThread?.id]);

  async function submitTextMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || !activeThread || sending) return;
    setSending(true);
    setChatError('');
    setMessageText('');
    try {
      await onSendMessage(activeThread.id, trimmed, { autoReply: autoReplyDemo });
    } catch (err) {
      setChatError(err.message || 'Failed to send message');
      setMessageText(trimmed);
    } finally {
      setSending(false);
    }
  }

  async function handleSend(e) {
    e.preventDefault();
    await submitTextMessage(messageText);
  }

  async function handleSchedule(e) {
    e.preventDefault();
    if (!sessionWhen.trim() || !activeThread) return;
    await onScheduleSession(activeThread.id, sessionWhen.trim(), sessionMode.trim() || 'Video Call');
    setSessionWhen('');
    setShowScheduler(false);
  }

  async function handleAddTask(e) {
    e.preventDefault();
    if (!newTaskTitle.trim() || !activeThread) return;
    const title = newTaskTitle.trim();
    setNewTaskTitle('');
    await onAddTask(activeThread.id, title);
  }

  async function handleAddResource(e) {
    e.preventDefault();
    if (!resTitle.trim() || !resUrl.trim() || !activeThread) return;
    await onAddResource(activeThread.id, resTitle.trim(), resUrl.trim());
    setResTitle('');
    setResUrl('');
  }

  const otherStudents = students.filter((s) => s.id !== currentStudent.id);
  const isAiThread = Boolean(activeThread?.partner?.is_ai);
  const isDemoPeer = Boolean(activeThread?.partner?.is_demo && !isAiThread);

  return (
    <div className="collab-layout">
      {/* LEFT PANE: EXCHANGES + THREADS */}
      <aside className="pane">
        <div className="pane-header">
          <h3 className="pane-title">Swaps & Messages</h3>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowNewChatPicker((v) => !v)}
            title="Start direct chat"
          >
            <MessageSquarePlus size={14} /> New
          </button>
        </div>

        <div className="pane-scroll">
          {showNewChatPicker && (
            <div className="exchange-mini" style={{ background: 'var(--accent-soft)' }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>Start chat with a peer</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {otherStudents.map((st) => (
                  <button
                    key={st.id}
                    className="btn btn-secondary btn-sm"
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => {
                      setShowNewChatPicker(false);
                      onStartChat(st);
                    }}
                  >
                    <Avatar name={st.name} color={st.avatar_color} size={20} />
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {exchanges.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div className="collab-block-title">Exchange Proposals</div>
              {exchanges.slice(0, 5).map((ex) => {
                const isIncoming = ex.recipient_id === currentStudent.id;
                const peerName = isIncoming ? ex.proposer_name : ex.recipient_name;
                const badgeClass =
                  ex.status === 'accepted'
                    ? 'badge-emerald'
                    : ex.status === 'completed'
                      ? 'badge-indigo'
                      : ex.status === 'declined'
                        ? 'badge-neutral'
                        : 'badge-amber';
                return (
                  <div key={ex.id} className="exchange-mini">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 6,
                        alignItems: 'center',
                      }}
                    >
                      <strong
                        style={{
                          cursor: ex.thread_id ? 'pointer' : 'default',
                          color: 'var(--ink)',
                        }}
                        onClick={() => ex.thread_id && setActiveThreadId(ex.thread_id)}
                      >
                        {ex.title}
                      </strong>
                      <span className={`badge ${badgeClass}`} style={{ textTransform: 'capitalize' }}>
                        {ex.status}
                      </span>
                    </div>
                    <div style={{ color: 'var(--ink-muted)', marginTop: 3 }}>
                      {isIncoming ? `From ${peerName}` : `To ${peerName}`}
                    </div>
                    {ex.offer_summary && (
                      <div style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>
                        {ex.offer_summary}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                      {isIncoming && ex.status === 'pending' && (
                        <>
                          <button
                            className="btn btn-emerald btn-sm"
                            onClick={() => onUpdateExchange(ex.id, 'accepted')}
                          >
                            <Check size={13} /> Accept
                          </button>
                          <button
                            className="btn btn-danger-soft btn-sm"
                            onClick={() => onUpdateExchange(ex.id, 'declined')}
                          >
                            <X size={13} /> Decline
                          </button>
                        </>
                      )}
                      {ex.status === 'accepted' && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => onUpdateExchange(ex.id, 'completed')}
                        >
                          <Sparkles size={13} /> Mark Completed
                        </button>
                      )}
                      {ex.thread_id && (
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => setActiveThreadId(ex.thread_id)}
                        >
                          Open Chat
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="collab-block-title">Collaboration Rooms</div>
          {threads.length === 0 ? (
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              Loading your collaboration rooms...
            </p>
          ) : (
            threads.map((t) => {
              const partnerIsAi = Boolean(t.partner?.is_ai);
              return (
                <button
                  key={t.id}
                  className={`thread-item ${t.id === activeThreadId ? 'active' : ''}`}
                  onClick={() => setActiveThreadId(t.id)}
                >
                  <Avatar name={t.partner?.name} color={t.partner?.avatar_color} size={38} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          color: 'var(--ink)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        {t.partner?.name}
                        {partnerIsAi && (
                          <span className="badge badge-indigo" style={{ padding: '1px 6px' }}>
                            <Bot size={11} /> AI
                          </span>
                        )}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                        {timeAgo(t.updated_at)}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.77rem',
                        fontWeight: 600,
                        color: 'var(--accent)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {t.topic}
                    </div>
                    <div className="thread-preview">
                      {t.lastMessage?.body || 'No messages yet — say hello!'}
                    </div>
                    {t.taskStats?.total > 0 && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--emerald)', marginTop: 3 }}>
                        Checklist: {t.taskStats.done}/{t.taskStats.total} done
                      </div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* CENTER PANE: LIVE CHAT STREAM */}
      <section className="pane">
        {!activeThread ? (
          <div className="empty-state" style={{ margin: 24 }}>
            <p style={{ fontWeight: 600 }}>Select a conversation or start a new skill swap.</p>
          </div>
        ) : (
          <>
            <div className="pane-header">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  cursor: isAiThread ? 'default' : 'pointer',
                }}
                onClick={() => !isAiThread && onViewStudent(activeThread.partner.id)}
              >
                <Avatar
                  name={activeThread.partner.name}
                  color={activeThread.partner.avatar_color}
                  size={36}
                />
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {activeThread.partner.name}
                    {isAiThread && (
                      <span className="badge badge-indigo">
                        <Bot size={12} /> Instant AI Coach
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {activeThread.topic} · {activeThread.partner.major}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {isDemoPeer && (
                  <button
                    type="button"
                    className={`btn btn-sm ${autoReplyDemo ? 'btn-emerald' : 'btn-secondary'}`}
                    onClick={() => setAutoReplyDemo((v) => !v)}
                    title="Toggle instant demo peer replies"
                  >
                    Auto-Reply: {autoReplyDemo ? 'On' : 'Off'}
                  </button>
                )}
                {!isAiThread && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowScheduler((v) => !v)}
                  >
                    <Calendar size={14} /> Schedule Session
                  </button>
                )}
              </div>
            </div>

            {showScheduler && (
              <form
                onSubmit={handleSchedule}
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  background: 'var(--emerald-soft)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                <input
                  required
                  placeholder="When? e.g. Thu, 5:30 PM"
                  value={sessionWhen}
                  onChange={(e) => setSessionWhen(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 150,
                    padding: '7px 10px',
                    borderRadius: 8,
                    border: '1px solid #a7f3d0',
                  }}
                />
                <input
                  placeholder="Where? e.g. Zoom / Library 2B"
                  value={sessionMode}
                  onChange={(e) => setSessionMode(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 150,
                    padding: '7px 10px',
                    borderRadius: 8,
                    border: '1px solid #a7f3d0',
                  }}
                />
                <button type="submit" className="btn btn-emerald btn-sm">
                  Send Invite
                </button>
              </form>
            )}

            <div className="chat-messages">
              {activeThread.messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--ink-muted)', marginTop: 40 }}>
                  Start the conversation — propose a time or add shared goals on the right!
                </div>
              ) : (
                activeThread.messages.map((msg) => {
                  if (msg.kind === 'system') {
                    return (
                      <div key={msg.id} className="msg-row system">
                        <div className="msg-system-pill">{msg.body}</div>
                      </div>
                    );
                  }
                  const isMine = msg.sender_id === currentStudent.id;
                  return (
                    <div key={msg.id} className={`msg-row ${isMine ? 'mine' : 'theirs'}`}>
                      {msg.kind === 'session_invite' ? (
                        <div className="session-card">
                          <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Calendar size={14} /> {msg.body}
                          </div>
                          {msg.meta?.when && (
                            <div style={{ marginTop: 4, fontSize: '0.8rem' }}>
                              <strong>{msg.meta.when}</strong> · {msg.meta.mode}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="msg-bubble">
                          <FormattedText text={msg.body} />
                        </div>
                      )}
                      <div className="msg-time">
                        {isMine ? 'You' : msg.sender_name} · {timeAgo(msg.created_at)}
                      </div>
                    </div>
                  );
                })
              )}
              {sending && (
                <div className="msg-row theirs">
                  <div className="msg-bubble" style={{ color: 'var(--ink-muted)' }}>
                    {isAiThread ? 'AI Mentor is replying...' : 'Sending...'}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {isAiThread && (
              <div className="ai-prompts-bar">
                {AI_QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="prompt-chip"
                    disabled={sending}
                    onClick={() => submitTextMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {chatError && (
              <div
                style={{
                  padding: '7px 14px',
                  background: 'var(--rose-soft)',
                  color: 'var(--rose)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                {chatError}
              </div>
            )}

            <form className="chat-composer" onSubmit={handleSend}>
              <input
                disabled={sending}
                placeholder={
                  isAiThread
                    ? 'Ask the AI Mentor for peer matches, study plans, or topic help...'
                    : `Message ${activeThread.partner.name}...`
                }
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={sending || !messageText.trim()}
              >
                <Send size={14} /> {sending ? 'Sending...' : 'Send'}
              </button>
            </form>
          </>
        )}
      </section>

      {/* RIGHT PANE: COLLABORATION WORKSPACE */}
      <aside className="pane">
        <div className="pane-header">
          <h3 className="pane-title">Collaboration Workspace</h3>
        </div>
        {!activeThread ? (
          <div className="pane-scroll" style={{ color: 'var(--ink-muted)', fontSize: '0.85rem' }}>
            Open a chat to co-edit study checklists, shared notes, and resource links.
          </div>
        ) : (
          <div className="pane-scroll">
            <div className="collab-block">
              <div className="collab-block-title">Next Session</div>
              <div className="exchange-mini" style={{ margin: 0 }}>
                {activeThread.next_session_at ? (
                  <>
                    <div style={{ fontWeight: 700, color: 'var(--emerald)' }}>
                      {activeThread.next_session_at}
                    </div>
                    <div style={{ color: 'var(--ink-secondary)', marginTop: 2 }}>
                      {activeThread.next_session_mode}
                    </div>
                  </>
                ) : (
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {isAiThread
                      ? 'Ask the AI Mentor to build a study roadmap into your checklist below.'
                      : 'Not scheduled yet — use "Schedule Session" in chat.'}
                  </span>
                )}
              </div>
            </div>

            <div className="collab-block">
              <div className="collab-block-title">
                <span>Shared Checklist</span>
                <span>
                  {activeThread.tasks.filter((t) => t.completed).length}/{activeThread.tasks.length}
                </span>
              </div>
              <form onSubmit={handleAddTask} style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <input
                  placeholder="Add milestone or prep task..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  style={{
                    flex: 1,
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '7px 10px',
                    fontSize: '0.83rem',
                    background: 'var(--bg)',
                  }}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  <Plus size={14} />
                </button>
              </form>
              {activeThread.tasks.map((task) => (
                <div key={task.id} className={`task-item ${task.completed ? 'done' : ''}`}>
                  <button
                    type="button"
                    onClick={() => onToggleTask(activeThread.id, task.id, !task.completed)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: 0,
                      cursor: 'pointer',
                      color: task.completed ? 'var(--emerald)' : 'var(--ink-muted)',
                      marginTop: 1,
                    }}
                  >
                    {task.completed ? <CheckSquare size={16} /> : <Square size={16} />}
                  </button>
                  <span style={{ flex: 1 }}>{task.title}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(activeThread.id, task.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: 'var(--ink-muted)',
                      padding: 0,
                    }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div className="collab-block">
              <div className="collab-block-title">
                <span>Shared Notes</span>
                {notesDirty && (
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ padding: '3px 8px', fontSize: '0.73rem' }}
                    onClick={() => {
                      onUpdateNotes(activeThread.id, notesDraft);
                      setNotesDirty(false);
                    }}
                  >
                    <Save size={12} /> Save
                  </button>
                )}
              </div>
              <textarea
                className="notes-area"
                placeholder="Jot down session agendas, key takeaways, or code snippets..."
                value={notesDraft}
                onChange={(e) => {
                  setNotesDraft(e.target.value);
                  setNotesDirty(true);
                }}
              />
            </div>

            <div className="collab-block">
              <div className="collab-block-title">Pinned Study Resources</div>
              <form
                onSubmit={handleAddResource}
                style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 8 }}
              >
                <input
                  placeholder="Resource title (e.g. Figma Board)"
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: '6px 9px',
                    fontSize: '0.82rem',
                    background: 'var(--bg)',
                  }}
                />
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    placeholder="https://..."
                    value={resUrl}
                    onChange={(e) => setResUrl(e.target.value)}
                    style={{
                      flex: 1,
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      padding: '6px 9px',
                      fontSize: '0.82rem',
                      background: 'var(--bg)',
                    }}
                  />
                  <button type="submit" className="btn btn-secondary btn-sm">
                    <LinkIcon size={13} /> Pin
                  </button>
                </div>
              </form>
              {activeThread.resources.map((res) => (
                <div key={res.id} className="task-item">
                  <ExternalLink size={14} color="var(--accent)" style={{ marginTop: 2 }} />
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ flex: 1, fontWeight: 600, wordBreak: 'break-word' }}
                  >
                    {res.title}
                  </a>
                  <button
                    type="button"
                    onClick={() => onDeleteResource(activeThread.id, res.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: 'var(--ink-muted)',
                      padding: 0,
                    }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
