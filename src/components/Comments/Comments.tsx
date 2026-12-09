import React, { useMemo, useRef, useState } from "react";
import { Avatar } from "../Avatar/Avatar";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Dropdown } from "../Dropdown/Dropdown";
import { IconButton } from "../IconButton/IconButton";
import { HeartIcon, ReplyIcon } from "../Icons";
import { Input } from "../Input/Input";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Textarea } from "../Textarea/Textarea";

export interface CommentAuthor {
  /**
   * Display name
   */
  name: string;
  /**
   * Avatar URL
   */
  avatar?: string;
  /**
   * Small badge next to the name, for example "Author"
   */
  badge?: string;
}

export interface CommentData {
  /**
   * Unique id
   */
  id: string;
  /**
   * Comment author
   */
  author: CommentAuthor;
  /**
   * Comment text
   */
  body: string;
  /**
   * Posting date
   */
  date: string | Date;
  /**
   * Number of likes
   */
  likes?: number;
  /**
   * Whether the current user liked it
   */
  liked?: boolean;
  /**
   * Replies, shown nested
   */
  replies?: CommentData[];
}

export interface CommentSubmit {
  /**
   * Comment text
   */
  body: string;
  /**
   * Id of the comment being answered
   */
  parentId?: string;
  /**
   * Author of the new comment
   */
  author: CommentAuthor;
}

export interface CommentsProps {
  /**
   * Comments (controlled)
   */
  comments?: CommentData[];
  /**
   * Initial comments (uncontrolled)
   */
  defaultComments?: CommentData[];
  /**
   * Callback with the whole updated list
   */
  onChange?: (comments: CommentData[]) => void;
  /**
   * Signed in user, without one the form asks for a name
   */
  currentUser?: CommentAuthor;
  /**
   * Called when a comment is submitted, may return the saved comment and may be async
   */
  onSubmit?: (
    payload: CommentSubmit,
  ) => void | CommentData | Promise<void | CommentData>;
  /**
   * Called when a comment is liked or unliked
   */
  onLike?: (id: string, liked: boolean) => void;
  /**
   * Minimum comment length
   * @default 3
   */
  minLength?: number;
  /**
   * Maximum comment length
   * @default 1000
   */
  maxLength?: number;
  /**
   * Deepest level that can still receive replies
   * @default 3
   */
  maxDepth?: number;
  /**
   * Show the sort dropdown
   * @default true
   */
  sortable?: boolean;
  /**
   * Show the new comment form
   * @default true
   */
  showForm?: boolean;
  /**
   * Heading, defaults to the translated comment count, pass false to hide it
   */
  title?: React.ReactNode;
  /**
   * Additional className
   */
  className?: string;
}

type SortMode = "newest" | "oldest" | "top";

interface ThreadContext {
  locale: string;
  currentUser?: CommentAuthor;
  minLength: number;
  maxLength: number;
  maxDepth: number;
  replyingTo: string | null;
  setReplyingTo: (id: string | null) => void;
  onLike: (id: string) => void;
  onSubmit: (body: string, name: string, parentId?: string) => Promise<void>;
}

// ============================================
// HELPERS
// ============================================

const localeMap: Record<string, string> = {
  en: "en-US",
  fa: "fa-IR",
  fr: "fr-FR",
};

const countAll = (list: CommentData[]): number =>
  list.reduce((sum, item) => sum + 1 + countAll(item.replies ?? []), 0);

const mapTree = (
  list: CommentData[],
  id: string,
  update: (item: CommentData) => CommentData,
): CommentData[] =>
  list.map((item) =>
    item.id === id
      ? update(item)
      : item.replies
        ? { ...item, replies: mapTree(item.replies, id, update) }
        : item,
  );

const formatRelative = (value: string | Date, locale: string) => {
  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return "";

  const diff = (date.getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];

  for (const [unit, seconds] of steps) {
    if (Math.abs(diff) >= seconds)
      return rtf.format(Math.round(diff / seconds), unit);
  }

  return rtf.format(Math.round(diff), "second");
};

const timeOf = (value: string | Date) =>
  (value instanceof Date ? value : new Date(value)).getTime() || 0;

// ============================================
// FORM
// ============================================

interface FormProps {
  currentUser?: CommentAuthor;
  minLength: number;
  maxLength: number;
  placeholder: string;
  submitLabel: string;
  heading?: React.ReactNode;
  autoFocus?: boolean;
  onSubmit: (body: string, name: string) => Promise<void>;
  onCancel?: () => void;
}

const CommentForm: React.FC<FormProps> = ({
  currentUser,
  minLength,
  maxLength,
  placeholder,
  submitLabel,
  heading,
  autoFocus = false,
  onSubmit,
  onCancel,
}) => {
  const { t } = useI18n();
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  const tooShort = body.trim().length < minLength;
  const noName = !currentUser && name.trim() === "";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    setFailed(false);
    if (tooShort || noName) return;

    setLoading(true);
    try {
      await onSubmit(body.trim(), name.trim());
      setBody("");
      setTouched(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      {heading && (
        <p
          className="font-heading text-sm font-semibold text-[var(--color-text-primary)]"
          dir="auto"
        >
          {heading}
        </p>
      )}
      {currentUser ? (
        <p className="flex items-center gap-2 text-xs text-[var(--color-text-tertiary)]">
          <Avatar
            src={currentUser.avatar}
            fallbackText={currentUser.name}
            size="xs"
          />
          <span dir="auto">
            {t("comments.commentingAs", { name: currentUser.name })}
          </span>
        </p>
      ) : (
        <Input
          size="sm"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t("comments.namePlaceholder")}
          validation={touched && noName ? "error" : undefined}
          errorMessage={t("comments.nameRequired")}
          maxLength={60}
        />
      )}
      <Textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder={placeholder}
        rows={3}
        autoGrow
        showCount
        maxLength={maxLength}
        autoFocus={autoFocus}
        validation={
          touched && tooShort ? "error" : failed ? "error" : undefined
        }
        errorMessage={
          failed
            ? t("comments.error")
            : t("comments.tooShort", { min: minLength })
        }
      />
      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <Button type="button" size="sm" variant="glass" onClick={onCancel}>
            {t("comments.cancel")}
          </Button>
        )}
        <Button type="submit" size="sm" variant="primary" loading={loading}>
          {loading ? t("comments.posting") : submitLabel}
        </Button>
      </div>
    </form>
  );
};

// ============================================
// ITEM
// ============================================

const CommentItem: React.FC<{
  comment: CommentData;
  depth: number;
  ctx: ThreadContext;
}> = ({ comment, depth, ctx }) => {
  const { t, language } = useI18n();
  const replies = comment.replies ?? [];
  const [showReplies, setShowReplies] = useState(true);
  const replying = ctx.replyingTo === comment.id;
  const canReply = depth < ctx.maxDepth;

  return (
    <li className="list-none">
      <div className="flex gap-3">
        <Avatar
          src={comment.author.avatar}
          fallbackText={comment.author.name}
          size={depth === 0 ? "md" : "sm"}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              className="font-heading text-sm font-semibold text-[var(--color-text-primary)]"
              dir="auto"
            >
              {comment.author.name}
            </span>
            {comment.author.badge && (
              <Badge size="sm" variant="primary" outline>
                {comment.author.badge}
              </Badge>
            )}
            <time
              className="text-xs text-[var(--color-text-tertiary)]"
              dateTime={new Date(comment.date).toISOString()}
            >
              {formatRelative(comment.date, ctx.locale)}
            </time>
          </div>

          <p
            className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {comment.body}
          </p>

          <div className="-ms-2 mt-1.5 flex flex-wrap items-center gap-1">
            <IconButton
              toggle
              variant="ghost"
              size="sm"
              color="accent"
              icon={<HeartIcon />}
              activeIcon={<HeartIcon filled />}
              label={t("comments.like")}
              pressed={!!comment.liked}
              onPressedChange={() => ctx.onLike(comment.id)}
              count={comment.likes ? comment.likes : undefined}
            />
            {canReply && (
              <IconButton
                variant="ghost"
                size="sm"
                icon={<ReplyIcon />}
                aria-expanded={replying}
                onClick={() => ctx.setReplyingTo(replying ? null : comment.id)}
              >
                {t("comments.reply")}
              </IconButton>
            )}
            {replies.length > 0 && (
              <button
                type="button"
                onClick={() => setShowReplies((current) => !current)}
                className="cursor-pointer px-2 text-xs text-[var(--color-text-tertiary)] transition-colors duration-180 hover:text-[var(--color-primary)]"
              >
                {showReplies
                  ? t("comments.hideReplies")
                  : t("comments.showReplies", {
                      count: new Intl.NumberFormat(
                        localeMap[language] || language,
                      ).format(countAll(replies)),
                    })}
              </button>
            )}
          </div>

          {replying && (
            <div className="mt-3">
              <CommentForm
                currentUser={ctx.currentUser}
                minLength={ctx.minLength}
                maxLength={ctx.maxLength}
                placeholder={t("comments.replyPlaceholder")}
                submitLabel={t("comments.postReply")}
                autoFocus
                onSubmit={(body, name) => ctx.onSubmit(body, name, comment.id)}
                onCancel={() => ctx.setReplyingTo(null)}
              />
            </div>
          )}

          {replies.length > 0 && showReplies && (
            <ul className="m-0 mt-4 flex flex-col gap-5 border-s border-[var(--color-border-secondary)] p-0 ps-4">
              {replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  depth={depth + 1}
                  ctx={ctx}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
};

/**
 * Dara UI Comments - Threaded comments with replies, likes, sorting and a form
 *
 * Features:
 * - Nested replies that can be collapsed, with a configurable depth
 * - New comment and reply forms with length and name validation, character counter and loading state
 * - Optimistic posting, an async onSubmit may return the saved comment
 * - Like toggle with a pop animation and counts formatted for the page language
 * - Newest, oldest and most liked sorting
 * - Relative dates in the page language
 * - Controlled or uncontrolled list with a change callback
 * - Logical spacing, so threads mirror in RTL
 */
export const Comments: React.FC<CommentsProps> = ({
  comments,
  defaultComments = [],
  onChange,
  currentUser,
  onSubmit,
  onLike,
  minLength = 3,
  maxLength = 1000,
  maxDepth = 3,
  sortable = true,
  showForm = true,
  title,
  className = "",
}) => {
  const { t, language } = useI18n();
  const locale = localeMap[language] || language;
  const isControlled = comments !== undefined;
  const [internal, setInternal] = useState(defaultComments);
  const list = isControlled ? comments : internal;
  const listRef = useRef(list);
  listRef.current = list;
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const commit = (updater: (current: CommentData[]) => CommentData[]) => {
    const next = updater(listRef.current);
    listRef.current = next;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const handleLike = (id: string) => {
    let liked = false;

    commit((current) =>
      mapTree(current, id, (item) => {
        liked = !item.liked;
        return {
          ...item,
          liked,
          likes: Math.max(0, (item.likes ?? 0) + (liked ? 1 : -1)),
        };
      }),
    );

    onLike?.(id, liked);
  };

  const handleSubmit = async (
    body: string,
    name: string,
    parentId?: string,
  ) => {
    const author = currentUser ?? { name };
    let created: CommentData = {
      id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author,
      body,
      date: new Date(),
      likes: 0,
      liked: false,
      replies: [],
    };

    const result = await onSubmit?.({ body, parentId, author });
    if (result && typeof result === "object") created = result;

    commit((current) =>
      parentId
        ? mapTree(current, parentId, (item) => ({
            ...item,
            replies: [...(item.replies ?? []), created],
          }))
        : [created, ...current],
    );

    if (parentId) setReplyingTo(null);
  };

  const sorted = useMemo(() => {
    const copy = [...list];

    if (sortMode === "oldest")
      copy.sort((a, b) => timeOf(a.date) - timeOf(b.date));
    else if (sortMode === "top")
      copy.sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0));
    else copy.sort((a, b) => timeOf(b.date) - timeOf(a.date));

    return copy;
  }, [list, sortMode]);

  const total = countAll(list);
  const heading =
    title === undefined
      ? t("comments.title", {
          count: new Intl.NumberFormat(locale).format(total),
        })
      : title;

  const ctx: ThreadContext = {
    locale,
    currentUser,
    minLength,
    maxLength,
    maxDepth,
    replyingTo,
    setReplyingTo,
    onLike: handleLike,
    onSubmit: handleSubmit,
  };

  return (
    <section className={`flex flex-col gap-6 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {heading !== false && heading !== null && (
          <h2
            className="font-heading text-2xl font-bold text-[var(--color-text-primary)]"
            dir="auto"
          >
            {heading}
          </h2>
        )}
        {sortable && list.length > 1 && (
          <Dropdown
            size="sm"
            className="ms-auto"
            value={sortMode}
            onChange={(value) => setSortMode(value as SortMode)}
            options={[
              { value: "newest", label: t("comments.sortNewest") },
              { value: "oldest", label: t("comments.sortOldest") },
              { value: "top", label: t("comments.sortTop") },
            ]}
          />
        )}
      </div>

      {showForm && (
        <div className="glass p-4">
          <CommentForm
            currentUser={currentUser}
            minLength={minLength}
            maxLength={maxLength}
            placeholder={t("comments.placeholder")}
            submitLabel={t("comments.post")}
            heading={t("comments.write")}
            onSubmit={(body, name) => handleSubmit(body, name)}
          />
        </div>
      )}

      {sorted.length === 0 ? (
        <p
          className="py-8 text-center text-sm text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {t("comments.empty")}
        </p>
      ) : (
        <ul className="m-0 flex flex-col gap-7 p-0">
          {sorted.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              depth={0}
              ctx={ctx}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

Comments.displayName = "Comments";
export default Comments;
