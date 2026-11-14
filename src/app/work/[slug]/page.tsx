import { notFound } from "next/navigation";
import { getPosts, Team, toProjectListItems } from "@/utils/utils";
import {
  Meta,
  Schema,
  AvatarGroup,
  Column,
  Media,
  Text,
  SmartLink,
  Row,
  Line,
} from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { generateOGUrl } from "@/utils/generateOGUrl";
import { readingTime } from "@/utils/readingTime";
import { Metadata } from "next";
import { Projects } from "@/components/work/Projects";
import { DynamicTitle } from "@/components/mdx/DynamicTitle";
import { DynamicTabTitle } from "@/components/i18n/DynamicTabTitle";
import {
  ProjectsLabel,
  RelatedProjectsTitle,
} from "@/components/i18n/ClientLabels";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

const OG_FALLBACK = "/images/og/about.webp";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  const post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  const locale = await requestLocale();
  const title = locale === "pt" ? post.metadata.title_pt ?? post.metadata.title : post.metadata.title_en ?? post.metadata.title;
  const description = locale === "pt" ? post.metadata.summary_pt ?? post.metadata.summary : post.metadata.summary_en ?? post.metadata.summary;
  const path = `${work.path}/${post.slug}`;

  return {
    ...Meta.generate({
      title,
      description,
      baseURL: baseURL,
      image: generateOGUrl({
        baseURL,
        title,
        description,
        type: "work",
        tag: post.metadata.tag,
        date: post.metadata.publishedAt
          ? formatDate(post.metadata.publishedAt)
          : undefined,
        readTime: readingTime(post.content),
      }),
      path: localizedPath(path, locale),
    }),
    alternates: localeAlternates(path),
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const allProjects = getPosts(["src", "app", "work", "projects"]);
  const post = allProjects.find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const locale = await requestLocale();
  const projectPath = `${work.path}/${post.slug}`;

  const avatars =
    post.metadata.team?.map((person: Team) => ({
      src: person.avatar,
    })) || [];

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
      <DynamicTabTitle
        titlePt={post.metadata.title_pt}
        titleEn={post.metadata.title_en}
        fallback={post.metadata.title}
        suffixPt=" | Projetos"
        suffixEn=" | Work"
      />
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={localizedPath(projectPath, locale)}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={post.metadata.images?.[0] || OG_FALLBACK}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column maxWidth="s" gap="16" horizontal="center" align="center">
        <SmartLink href={localizedPath(work.path, locale)}>
          <ProjectsLabel />
        </SmartLink>
        <Text
          variant="body-default-xs"
          onBackground="neutral-weak"
          marginBottom="12"
        >
          {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
        </Text>
        <DynamicTitle
          fallback={post.metadata.title}
          titleEn={post.metadata.title_en}
          titlePt={post.metadata.title_pt}
        />
      </Column>

      <Row marginBottom="16" horizontal="center">
        <Row gap="16" vertical="center">
          {post.metadata.team && (
            <AvatarGroup reverse avatars={avatars} size="s" />
          )}
          <Text variant="label-default-m" onBackground="brand-weak">
            {post.metadata.team?.map((member: Team, idx: number) => (
              <span key={idx}>
                {idx > 0 && (
                  <Text as="span" onBackground="neutral-weak">
                    ,{" "}
                  </Text>
                )}
                <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
              </span>
            ))}
          </Text>
        </Row>
      </Row>

      <ProjectLinks
        link={post.metadata.link}
        repository={post.metadata.repository}
      />

      {post.metadata.images.length > 0 && (
        <Media
          priority
          aspectRatio="16 / 9"
          radius="m"
          alt="image"
          src={post.metadata.images[0]}
        />
      )}
      <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
        <CustomMDX source={post.content} />
      </Column>
      <Column fillWidth gap="40" horizontal="center" marginTop="40">
        <Line maxWidth="40" />
        <RelatedProjectsTitle />
        <Projects
          posts={toProjectListItems(allProjects)}
          exclude={[post.slug]}
          range={[1, 2]}
        />
      </Column>
      <ScrollToHash />
    </Column>
  );
}
