import { Column, Heading, RevealFx, Schema, Text } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { Posts, PostData } from "@/components/blog/Posts";
import { DynamicTabTitle } from "@/components/i18n/DynamicTabTitle";
import { Mailchimp } from "@/components/Mailchimp";
import type { ContentTranslation } from "@/resources/content-i18n";
import type { Locale } from "@/utils/locale";

const OG_IMAGE = "/images/og/about.webp";

interface BlogViewProps {
  posts: PostData[];
  content: ContentTranslation;
  locale: Locale;
}

export default function BlogView({ posts, content, locale }: BlogViewProps) {
  const { blog, person } = content;

  // Encontra o post marcado com highlight e separa do resto para impedir
  // que o componente <Posts> reordene tudo internamente por data.
  const highlightedPosts = posts.filter(
    (p) => p.metadata.highlight === "true" || p.metadata.highlight === true,
  );
  const highlightedPost =
    highlightedPosts.length > 0 ? highlightedPosts[0] : null;
  const normalPosts = posts.filter((p) => p.slug !== highlightedPost?.slug);

  return (
    <Column maxWidth="m" paddingTop="24" horizontal="center">
      <DynamicTabTitle
        titlePt="Blog | Victor Rocha"
        titleEn="Blog | Victor Rocha"
        fallback="Victor Rocha"
      />
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-title { animation: heroFadeUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) both; }
        .hero-desc { animation: heroFadeUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) 60ms both; }
        @media (prefers-reduced-motion: reduce) {
          .hero-title, .hero-desc { animation: none; opacity: 1; transform: none; }
        }
      `}</style>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={blog.path}
        title={blog.title}
        description={blog.description}
        image={OG_IMAGE}
        author={{
          name: person.name,
          url: `${baseURL}${blog.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Column fillWidth gap="m" align="center" marginBottom="xl">
        <Heading
          className="hero-title"
          variant="heading-strong-xl"
          align="center"
        >
          {blog.title}
        </Heading>
        {blog.description && (
          <Text
            className="hero-desc"
            variant="body-default-l"
            onBackground="neutral-weak"
            align="center"
          >
            {blog.description}
          </Text>
        )}
      </Column>

      <RevealFx fillWidth translateY="20" delay={0.1}>
        <Column fillWidth flex={1} gap="40">
          {highlightedPost ? (
            <>
              {/* Post Destaque Isolado */}
              <Posts posts={[highlightedPost]} range={[1, 1]} thumbnail />

              {/* Próximos 2 posts em coluna dupla */}
              {normalPosts.length > 0 && (
                <Posts
                  posts={normalPosts}
                  range={[1, 2]}
                  columns="2"
                  thumbnail
                  direction="column"
                />
              )}

              <Mailchimp marginBottom="l" />

              {/* Artigos Anteriores */}
              {normalPosts.length > 2 && (
                <>
                  <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
                    {locale === "pt"
                      ? "Artigos anteriores"
                      : "Earlier posts"}
                  </Heading>
                  <Posts posts={normalPosts} range={[3]} columns="2" />
                </>
              )}
            </>
          ) : (
            /* Fallback caso nenhum post tenha o highlight="true" no .mdx */
            <>
              <Posts posts={normalPosts} range={[1, 1]} thumbnail />
              {normalPosts.length > 1 && (
                <Posts
                  posts={normalPosts}
                  range={[2, 3]}
                  columns="2"
                  thumbnail
                  direction="column"
                />
              )}
              <Mailchimp marginBottom="l" />
              {normalPosts.length > 3 && (
                <>
                  <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
                    {locale === "pt"
                      ? "Artigos anteriores"
                      : "Earlier posts"}
                  </Heading>
                  <Posts posts={normalPosts} range={[4]} columns="2" />
                </>
              )}
            </>
          )}
        </Column>
      </RevealFx>
    </Column>
  );
}
