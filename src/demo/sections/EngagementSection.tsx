import { useRef, useState } from "react";
import {
  AuthorCard,
  Badge,
  BlogCard,
  BookmarkIcon,
  Button,
  Comments,
  Divider,
  EmptyState,
  HeartIcon,
  IconButton,
  ImageZoom,
  NewsletterCTA,
  PostNav,
  Prose,
  ReaderControls,
  ReactionBar,
  SearchDialog,
  SearchTrigger,
  ShareBar,
  ShareIcon,
  Skeleton,
  SkeletonArticle,
  SkeletonCard,
  SkeletonText,
  Switch,
  Table,
  Toggle,
  useI18n,
  useTheme,
} from "../../index";
import type { CommentData, SearchItem, TableColumn } from "../../index";
import { hrefFor, navigate } from "../routing/router";
import { Preview, Section } from "../shared/Section";

interface Row {
  name: string;
  category: "actions" | "forms" | "effects" | "feedback" | "blog";
  size: number;
  status: "stable" | "beta";
}

const rows: Row[] = [
  { name: "Button", category: "actions", size: 6.2, status: "stable" },
  { name: "Dropdown", category: "forms", size: 14.8, status: "stable" },
  { name: "Globe", category: "effects", size: 22.4, status: "beta" },
  { name: "Toast", category: "feedback", size: 5.1, status: "stable" },
  { name: "Comments", category: "blog", size: 17.3, status: "beta" },
];

const authorLinks = [
  { url: "https://github.com" },
  { url: "https://x.com" },
  { url: "https://linkedin.com" },
  { url: "https://example.com" },
  { url: "mailto:hello@example.com" },
];

const shareUrl = "https://example.com/blog/glass-interface";

const hoursAgo = (count: number) => new Date(Date.now() - count * 3600 * 1000);

export const EngagementSection = () => {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const readerRef = useRef<HTMLElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const comments: CommentData[] = [
    {
      id: "1",
      author: {
        name: t("demo.engagement.comments.author1"),
        avatar: "https://i.pravatar.cc/100?img=12",
      },
      body: t("demo.engagement.comments.body1"),
      date: hoursAgo(5),
      likes: 12,
      replies: [
        {
          id: "1-1",
          author: {
            name: t("demo.engagement.comments.author2"),
            avatar: "https://i.pravatar.cc/100?img=5",
            badge: t("demo.engagement.comments.badge"),
          },
          body: t("demo.engagement.comments.body2"),
          date: hoursAgo(3),
          likes: 4,
        },
      ],
    },
    {
      id: "2",
      author: { name: t("demo.engagement.comments.author3") },
      body: t("demo.engagement.comments.body3"),
      date: hoursAgo(30),
      likes: 3,
    },
  ];

  const searchItems: SearchItem[] = [
    {
      id: "p1",
      title: t("demo.engagement.search.post1"),
      description: t("demo.engagement.search.post1Desc"),
      category: t("demo.engagement.search.categoryPosts"),
      href: hrefFor("components/blog"),
    },
    {
      id: "p2",
      title: t("demo.engagement.search.post2"),
      description: t("demo.engagement.search.post2Desc"),
      category: t("demo.engagement.search.categoryPosts"),
      href: hrefFor("examples/blog-post"),
    },
    {
      id: "p3",
      title: t("demo.engagement.search.post3"),
      description: t("demo.engagement.search.post3Desc"),
      category: t("demo.engagement.search.categoryPosts"),
      keywords: ["rtl", "persian"],
      href: hrefFor("docs/localization"),
    },
    {
      id: "g1",
      title: t("demo.engagement.search.page1"),
      description: t("demo.engagement.search.page1Desc"),
      category: t("demo.engagement.search.categoryPages"),
      href: hrefFor("components/actions"),
    },
    {
      id: "g2",
      title: t("demo.engagement.search.page2"),
      description: t("demo.engagement.search.page2Desc"),
      category: t("demo.engagement.search.categoryPages"),
      href: hrefFor("docs/theming"),
    },
  ];

  const columns: TableColumn<Row>[] = [
    {
      key: "name",
      header: t("demo.engagement.table.component"),
      sortable: true,
    },
    {
      key: "category",
      header: t("demo.engagement.table.category"),
      sortable: true,
      sortValue: (row) => t(`demo.engagement.table.categories.${row.category}`),
      render: (row) => t(`demo.engagement.table.categories.${row.category}`),
    },
    {
      key: "size",
      header: t("demo.engagement.table.size"),
      sortable: true,
      numeric: true,
      align: "end",
    },
    {
      key: "status",
      header: t("demo.engagement.table.status"),
      render: (row) => (
        <Badge
          size="sm"
          variant={row.status === "stable" ? "success" : "warning"}
        >
          {t(`demo.engagement.table.${row.status}`)}
        </Badge>
      ),
    },
  ];

  const cardProps = {
    title: t("demo.engagement.skeleton.cardTitle"),
    excerpt: t("demo.engagement.skeleton.cardExcerpt"),
    coverImage: "https://picsum.photos/seed/engagement-card/400/250",
    author: t("demo.engagement.skeleton.cardAuthor"),
    date: new Date("2026-03-14"),
    readTime: 5,
    category: t("demo.engagement.postNav.category"),
  };

  return (
    <Section
      id="engagement"
      title={t("demo.sections.engagement.title")}
      description={t("demo.sections.engagement.description")}
    >
      <Preview title={t("demo.engagement.author.title")} grid>
        <AuthorCard
          name={t("demo.engagement.author.name")}
          role={t("demo.engagement.author.role")}
          bio={t("demo.engagement.author.bio")}
          avatar="https://i.pravatar.cc/200?img=5"
          href="#"
          posts={42}
          followers={12800}
          showFollow
          glow="primary"
          links={authorLinks}
        />
        <div className="flex flex-col justify-center gap-6 md:col-span-1 xl:col-span-2">
          <AuthorCard
            layout="inline"
            name={t("demo.engagement.author.name")}
            role={t("demo.engagement.author.role")}
            bio={t("demo.engagement.author.bio")}
            avatar="https://i.pravatar.cc/200?img=5"
            posts={42}
            followers={12800}
            showFollow
            links={authorLinks.slice(0, 2)}
          />
          <AuthorCard
            layout="compact"
            name={t("demo.engagement.author.name")}
            role={t("demo.engagement.author.role")}
            avatar="https://i.pravatar.cc/200?img=5"
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.share.title")}>
        <div className="flex w-full flex-wrap items-start gap-10">
          <ShareBar
            url={shareUrl}
            title={t("demo.engagement.share.postTitle")}
            platforms={["x", "linkedin", "telegram", "copy", "native"]}
          />
          <ShareBar
            url={shareUrl}
            title={t("demo.engagement.share.postTitle")}
            showLabels
            variant="outline"
            size="sm"
            label={false}
          />
          <ShareBar
            url={shareUrl}
            title={t("demo.engagement.share.postTitle")}
            layout="vertical"
            variant="ghost"
            label={false}
            platforms={["x", "telegram", "copy"]}
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.buttons.title")}>
        <div className="flex w-full flex-wrap items-center gap-3">
          <Toggle
            glow
            color="accent"
            icon={<HeartIcon />}
            activeIcon={<HeartIcon filled />}
            label={t("demo.engagement.buttons.like")}
            count={128}
          />
          <Toggle
            color="secondary"
            icon={<BookmarkIcon />}
            activeIcon={<BookmarkIcon filled />}
          >
            {t("demo.engagement.buttons.save")}
          </Toggle>
          <IconButton
            icon={<ShareIcon />}
            label={t("demo.engagement.buttons.share")}
          />
          <IconButton
            loading
            icon={<ShareIcon />}
            label={t("demo.engagement.buttons.loading")}
          />
        </div>
        <div className="flex w-full flex-wrap items-center gap-3">
          {(["glass", "ghost", "solid", "outline"] as const).map((variant) => (
            <Toggle
              key={variant}
              variant={variant}
              shape={variant === "outline" ? "rounded" : "circle"}
              icon={<BookmarkIcon />}
              activeIcon={<BookmarkIcon filled />}
              label={variant}
            />
          ))}
        </div>
      </Preview>

      <Preview title={t("demo.engagement.reactions.title")}>
        <div className="flex w-full flex-col items-start gap-5">
          <ReactionBar
            defaultReactions={[
              { id: "like", emoji: "👍", count: 128, reacted: true },
              { id: "love", emoji: "❤️", count: 54 },
              { id: "fire", emoji: "🔥", count: 1280 },
            ]}
          />
          <ReactionBar size="sm" allowMultiple={false} defaultReactions={[]} />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.postNav.title")}>
        <div className="w-full">
          <PostNav
            previous={{
              title: t("demo.engagement.postNav.previousTitle"),
              excerpt: t("demo.engagement.postNav.previousExcerpt"),
              href: "#",
              coverImage: "https://picsum.photos/seed/prev/200/200",
            }}
            next={{
              title: t("demo.engagement.postNav.nextTitle"),
              excerpt: t("demo.engagement.postNav.nextExcerpt"),
              href: "#",
              coverImage: "https://picsum.photos/seed/next/200/200",
            }}
            related={[
              {
                title: t("demo.engagement.postNav.related1Title"),
                excerpt: t("demo.engagement.postNav.related1Excerpt"),
                coverImage: "https://picsum.photos/seed/rel1/400/250",
                category: t("demo.engagement.postNav.category"),
                link: "#",
                readTime: 8,
              },
              {
                title: t("demo.engagement.postNav.related2Title"),
                excerpt: t("demo.engagement.postNav.related2Excerpt"),
                coverImage: "https://picsum.photos/seed/rel2/400/250",
                category: t("demo.engagement.postNav.category"),
                link: "#",
                readTime: 6,
              },
            ]}
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.skeleton.title")} grid>
        <div className="col-span-full">
          <Switch
            label={t("demo.engagement.skeleton.switch")}
            checked={loading}
            onCheckedChange={setLoading}
            glow
          />
        </div>
        {loading ? <SkeletonCard /> : <BlogCard {...cardProps} />}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Skeleton variant="circle" width={48} height={48} />
            <Skeleton variant="rounded" width={120} height={48} />
            <Skeleton variant="text" width={140} />
          </div>
          <SkeletonText lines={4} />
        </div>
        <div className="md:col-span-2 xl:col-span-1">
          <p className="mb-2 text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
            {t("demo.engagement.skeleton.article")}
          </p>
          <SkeletonArticle paragraphs={1} cover={false} />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.emptyState.title")} grid>
        <EmptyState
          size="sm"
          query={t("demo.engagement.emptyState.query")}
          onClear={() => {}}
        />
        <EmptyState size="sm" variant="empty" />
        <EmptyState size="sm" variant="error" onRetry={() => {}} />
        <div className="col-span-full">
          <EmptyState
            variant="notFound"
            size="lg"
            homeHref={hrefFor("components/actions")}
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.search.title")}>
        <p className="w-full text-xs text-[var(--color-text-tertiary)]">
          {t("demo.engagement.search.hint")}
        </p>
        <SearchTrigger onClick={() => setSearchOpen(true)} />
        <SearchTrigger compact onClick={() => setSearchOpen(true)} />
        <Button variant="glass" onClick={() => setSearchOpen(true)}>
          {t("demo.engagement.search.open")}
        </Button>
        <SearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          items={searchItems}
          recent={searchItems.slice(0, 3)}
          shortcut={false}
          navigate={navigate}
        />
      </Preview>

      <Preview title={t("demo.engagement.comments.title")}>
        <div className="w-full">
          <Comments defaultComments={comments} />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.newsletter.title")}>
        <div className="flex w-full flex-col gap-6">
          <NewsletterCTA
            onSubscribe={() =>
              new Promise((resolve) => setTimeout(resolve, 900))
            }
          />
          <NewsletterCTA
            variant="inline"
            onSubscribe={() =>
              new Promise((resolve) => setTimeout(resolve, 900))
            }
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.table.title")}>
        <div className="w-full">
          <Table<Row>
            caption={t("demo.engagement.table.caption")}
            columns={columns}
            data={rows}
            rowKey={(row) => row.name}
            defaultSort={{ key: "name", direction: "asc" }}
            striped
          />
        </div>
      </Preview>

      <Preview title={t("demo.engagement.zoom.title")} grid>
        <ImageZoom
          src="https://picsum.photos/seed/zoom/900/500"
          fullSrc="https://picsum.photos/seed/zoom/1800/1000"
          alt={t("demo.engagement.zoom.alt")}
          caption={t("demo.engagement.zoom.caption")}
          aspectRatio="16 / 9"
        />
      </Preview>

      <Preview title={t("demo.engagement.divider.title")}>
        <div className="w-full">
          {(["solid", "dashed", "gradient", "glow", "dots"] as const).map(
            (variant) => (
              <Divider
                key={variant}
                variant={variant}
                color="primary"
                spacing="sm"
              />
            ),
          )}
          <Divider
            variant="gradient"
            color="secondary"
            label={t("demo.engagement.divider.label")}
          />
          <div className="flex h-8 items-center text-sm text-[var(--color-text-secondary)]">
            <span>{t("demo.engagement.postNav.category")}</span>
            <Divider orientation="vertical" spacing="md" />
            <span>8</span>
            <Divider orientation="vertical" spacing="md" />
            <span>12k</span>
          </div>
        </div>
      </Preview>

      <Preview title={t("demo.engagement.reader.title")}>
        <div className="flex w-full flex-col gap-6">
          <div className="flex justify-end">
            <ReaderControls
              variant="popover"
              target={readerRef}
              theme={theme}
              onThemeChange={setTheme}
            />
          </div>
          <Prose ref={readerRef}>
            <h3>{t("demo.engagement.reader.heading")}</h3>
            <p>{t("demo.engagement.reader.paragraph1")}</p>
            <p>{t("demo.engagement.reader.paragraph2")}</p>
          </Prose>
        </div>
      </Preview>
    </Section>
  );
};
