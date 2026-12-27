import { useRef, useState } from "react";
import {
  Blockquote,
  Breadcrumbs,
  Button,
  Callout,
  CodeBlock,
  HomeIcon,
  Pagination,
  PostHeader,
  Prose,
  ReadingProgress,
  TableOfContents,
  Tag,
  Textarea,
  useI18n,
} from "../../index";
import { Preview, Section } from "../shared/Section";

const sample = `import { Prose, CodeBlock, Callout } from "dara-ui";

// Everything inside Prose is styled automatically
export function Post({ source }: { source: string }) {
  return (
    <Prose>
      <CodeBlock language="tsx" code={source} />
      <Callout variant="tip">Keep it calm.</Callout>
    </Prose>
  );
}`;

const initialTags = ["React", "CSS", "Design", "UI"];

export const BlogSection = () => {
  const { t } = useI18n();
  const articleRef = useRef<HTMLElement>(null);
  const [tags, setTags] = useState(initialTags);
  const [selected, setSelected] = useState<string[]>(["React"]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const author = {
    name: t("demo.blog.header.author"),
    role: t("demo.blog.header.role"),
    avatar: "https://i.pravatar.cc/150?img=5",
  };

  const headerTags = [
    t("demo.blog.header.tagOne"),
    t("demo.blog.header.tagTwo"),
    t("demo.blog.header.tagThree"),
  ];

  return (
    <Section
      id="blog"
      title={t("demo.sections.blog.title")}
      description={t("demo.sections.blog.description")}
    >
      <ReadingProgress target={articleRef} />

      <Preview title={t("demo.blog.header.title")}>
        <div className="w-full">
          <PostHeader
            title={t("demo.blog.header.postTitle")}
            excerpt={t("demo.blog.header.excerpt")}
            category={t("demo.blog.header.category")}
            categoryHref="#"
            tags={headerTags}
            author={author}
            date={new Date("2026-03-14")}
            updated={new Date("2026-04-02")}
            readTime={8}
            views={12840}
            coverImage="https://picsum.photos/seed/post-header/1400/600"
            breadcrumbs={
              <Breadcrumbs
                items={[
                  { label: t("demo.blog.header.home"), href: "#" },
                  { label: t("demo.blog.header.blog"), href: "#" },
                  { label: t("demo.blog.header.category") },
                ]}
              />
            }
          />
        </div>
      </Preview>

      <Preview title={t("demo.blog.header.overlay")}>
        <div className="w-full">
          <PostHeader
            layout="overlay"
            gradientTitle
            title={t("demo.blog.header.postTitle")}
            category={t("demo.blog.header.category")}
            author={author}
            date={new Date("2026-03-14")}
            readTime={8}
            views={12840}
            coverImage="https://picsum.photos/seed/post-overlay/1400/700"
          />
        </div>
      </Preview>

      <Preview title={t("demo.blog.article.title")}>
        <p className="w-full text-xs text-[var(--color-text-tertiary)]">
          {t("demo.blog.article.hint")}
        </p>
        <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_13rem]">
          <Prose ref={articleRef} maxWidth="none">
            <h2>{t("demo.blog.article.heading1")}</h2>
            <p>
              {t("demo.blog.article.intro")} <code>Prose</code>{" "}
              <a href="#">{t("demo.blog.article.link")}</a>.
            </p>
            <figure>
              <img
                src="https://picsum.photos/seed/article-cover/900/400"
                alt={t("demo.blog.article.caption")}
              />
              <figcaption>{t("demo.blog.article.caption")}</figcaption>
            </figure>
            <h2>{t("demo.blog.article.heading2")}</h2>
            <p>{t("demo.blog.article.paragraph2")}</p>
            <ul>
              <li>{t("demo.blog.article.listOne")}</li>
              <li>{t("demo.blog.article.listTwo")}</li>
              <li>{t("demo.blog.article.listThree")}</li>
            </ul>
            <Blockquote author={t("demo.blog.article.quoteAuthor")}>
              {t("demo.blog.article.quote")}
            </Blockquote>
            <h2>{t("demo.blog.article.heading3")}</h2>
            <p>{t("demo.blog.article.paragraph3")}</p>
            <CodeBlock code={sample} filename="Post.tsx" highlightLines={[5]} />
            <Callout variant="info">{t("demo.blog.article.infoText")}</Callout>
            <Callout variant="tip">{t("demo.blog.article.tipText")}</Callout>
            <Callout variant="warning">
              {t("demo.blog.article.warningText")}
            </Callout>
            <Callout variant="danger" glow>
              {t("demo.blog.article.dangerText")}
            </Callout>
            <hr />
            <Blockquote
              variant="pull"
              author={t("demo.blog.article.pullAuthor")}
            >
              {t("demo.blog.article.pull")}
            </Blockquote>
          </Prose>
          <aside className="hidden lg:block">
            <TableOfContents target={articleRef} />
          </aside>
        </div>
      </Preview>

      <Preview title={t("demo.blog.textarea.title")} grid>
        <Textarea
          label={t("demo.blog.textarea.label")}
          placeholder={t("demo.blog.textarea.placeholder")}
          helperText={t("demo.blog.textarea.helper")}
          showCount
          maxLength={140}
        />
        <Textarea
          label={t("demo.blog.textarea.grow")}
          rows={2}
          autoGrow
          placeholder={t("demo.blog.textarea.placeholder")}
        />
        <Textarea
          placeholder={t("demo.blog.textarea.placeholder")}
          validation="error"
          errorMessage={t("demo.blog.textarea.error")}
        />
        <Textarea
          placeholder={t("demo.blog.textarea.placeholder")}
          validation="success"
          successMessage={t("demo.blog.textarea.success")}
          defaultValue="..."
        />
      </Preview>

      <Preview title={t("demo.blog.tags.title")}>
        <div className="flex w-full flex-wrap items-center gap-2">
          {(
            [
              "primary",
              "secondary",
              "accent",
              "success",
              "danger",
              "warning",
              "neutral",
            ] as const
          ).map((variant) => (
            <Tag key={variant} variant={variant} hash>
              {t(`demo.labels.${variant === "neutral" ? "outline" : variant}`)}
            </Tag>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-2">
          {initialTags.map((name) => (
            <Tag
              key={name}
              glow
              selected={selected.includes(name)}
              onSelectedChange={(next) =>
                setSelected((prev) =>
                  next ? [...prev, name] : prev.filter((item) => item !== name),
                )
              }
            >
              {name}
            </Tag>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-2">
          {tags.map((name) => (
            <Tag
              key={name}
              variant="secondary"
              removable
              onRemove={() => setTags((prev) => prev.filter((i) => i !== name))}
            >
              {name}
            </Tag>
          ))}
          {tags.length < initialTags.length && (
            <Button
              size="sm"
              variant="glass"
              onClick={() => setTags(initialTags)}
            >
              {t("demo.blog.tags.reset")}
            </Button>
          )}
        </div>
        <div className="flex w-full flex-wrap items-center gap-2">
          <Tag href="#" hash variant="neutral" size="sm">
            {t("demo.blog.header.tagOne")}
          </Tag>
          <Tag href="#" hash variant="neutral" size="md">
            {t("demo.blog.header.tagTwo")}
          </Tag>
          <Tag href="#" hash variant="neutral" size="lg">
            {t("demo.blog.header.tagThree")}
          </Tag>
        </div>
      </Preview>

      <Preview title={t("demo.blog.pagination.title")}>
        <div className="flex w-full flex-col items-center gap-6">
          <Pagination totalPages={20} defaultPage={8} showEdges />
          <Pagination totalPages={9} defaultPage={2} variant="simple" />
          <Pagination
            variant="loadMore"
            page={pages}
            totalPages={5}
            loading={loading}
            itemsLoaded={pages * 6}
            itemsTotal={30}
            onLoadMore={() => {
              setLoading(true);
              window.setTimeout(() => {
                setPages((prev) => Math.min(5, prev + 1));
                setLoading(false);
              }, 900);
            }}
          />
        </div>
      </Preview>

      <Preview title={t("demo.blog.breadcrumbs.title")}>
        <div className="flex w-full flex-col items-start gap-4">
          <Breadcrumbs
            items={[
              {
                label: t("demo.blog.breadcrumbs.home"),
                href: "#",
                icon: <HomeIcon className="h-4 w-4" />,
              },
              { label: t("demo.blog.breadcrumbs.blog"), href: "#" },
              { label: t("demo.blog.breadcrumbs.design"), href: "#" },
              { label: t("demo.blog.breadcrumbs.post") },
            ]}
          />
          <Breadcrumbs
            variant="glass"
            items={[
              { label: t("demo.blog.breadcrumbs.home"), href: "#" },
              { label: t("demo.blog.breadcrumbs.blog"), href: "#" },
              { label: t("demo.blog.breadcrumbs.post") },
            ]}
          />
          <Breadcrumbs
            maxItems={3}
            items={[
              { label: t("demo.blog.breadcrumbs.home"), href: "#" },
              { label: t("demo.blog.breadcrumbs.blog"), href: "#" },
              { label: t("demo.blog.breadcrumbs.guides"), href: "#" },
              { label: t("demo.blog.breadcrumbs.theming"), href: "#" },
              { label: t("demo.blog.breadcrumbs.post") },
            ]}
          />
        </div>
      </Preview>
    </Section>
  );
};
