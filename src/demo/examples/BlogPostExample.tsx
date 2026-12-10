import {
  AuthorCard,
  Callout,
  Divider,
  PostHeader,
  Prose,
  ReactionBar,
  ShareBar,
  useI18n,
} from "../../index";

export const BlogPostExample = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.content.blog.${key}`);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10">
      <PostHeader
        title={text("title")}
        excerpt={text("excerpt")}
        category={text("category")}
        tags={[text("tagOne"), text("tagTwo")]}
        author={{ name: text("author"), role: text("role") }}
        date={new Date("2026-05-04")}
        readTime={6}
        views={4280}
        coverImage="https://picsum.photos/seed/example-post/1400/600"
      />

      <Prose maxWidth="none" dropCap>
        <p>{text("intro")}</p>
        <h2>{text("headingOne")}</h2>
        <p>{text("paragraphOne")}</p>
        <Callout variant="tip">{text("tip")}</Callout>
        <h2>{text("headingTwo")}</h2>
        <p>{text("paragraphTwo")}</p>
        <ul>
          <li>{text("pointOne")}</li>
          <li>{text("pointTwo")}</li>
          <li>{text("pointThree")}</li>
        </ul>
      </Prose>

      <Divider variant="gradient" color="primary" label={text("end")} />

      <div className="flex flex-wrap items-center justify-between gap-6">
        <ReactionBar
          defaultReactions={[
            { id: "like", emoji: "👍", count: 24 },
            { id: "love", emoji: "❤️", count: 9 },
          ]}
        />
        <ShareBar
          url="https://example.com/blog/calm-interfaces"
          title={text("title")}
          label={false}
          variant="ghost"
          size="sm"
        />
      </div>

      <AuthorCard
        layout="inline"
        name={text("author")}
        role={text("role")}
        bio={text("bio")}
        posts={18}
        followers={2400}
        showFollow
      />
    </div>
  );
};

export default BlogPostExample;
