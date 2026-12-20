import { json } from '@remix-run/cloudflare';
import { useLoaderData } from '@remix-run/react';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Image } from '~/components/image';
import { projectImage } from '~/data/project-images';
import { getProject, projects } from '~/data/projects';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { Fragment } from 'react';
import { baseMeta } from '~/utils/meta';
import { media } from '~/utils/style';
import styles from './project.module.css';

const imageSizes = `(max-width: ${media.mobile}px) 100vw, (max-width: ${media.tablet}px) 90vw, 80vw`;

export const loader = ({ params }) => {
  const project = getProject(params.slug);
  if (!project) {
    throw new Response(null, { status: 404, statusText: 'Not found' });
  }
  return json({ slug: project.slug });
};

export const meta = ({ data }) => {
  const project = getProject(data?.slug);
  if (!project) return [{ title: '404 | Not found' }];
  return baseMeta({ title: project.title, description: project.summary, prefix: 'Projects' });
};

export default function Project() {
  const { slug } = useLoaderData();
  const project = getProject(slug);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const cover = projectImage(project.cover);

  return (
    <Fragment>
      <ProjectContainer>
        <ProjectBackground
          srcSet={cover.srcSet}
          placeholder={cover.placeholder}
          width={cover.width}
          height={cover.height}
          opacity={0.9}
        />
        <ProjectHeader
          title={project.title}
          description={project.description}
          url={project.liveUrl || project.repoUrl}
          linkLabel={project.liveUrl ? 'Visit website' : 'View on GitHub'}
          roles={project.stack}
        />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              {...cover}
              sizes={imageSizes}
              alt={`${project.title}: main screen`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        {project.sections.map((section, sectionIndex) => (
          <ProjectSection key={section.heading} light={sectionIndex % 2 === 0}>
            <ProjectSectionContent>
              <ProjectTextRow>
                <ProjectSectionHeading>{section.heading}</ProjectSectionHeading>
                {section.text.map(paragraph => (
                  <ProjectSectionText key={paragraph}>{paragraph}</ProjectSectionText>
                ))}
              </ProjectTextRow>
              {!!section.images?.length && (
                <div className={styles.images}>
                  {section.images.map((name, imageIndex) => (
                    <Image
                      key={name}
                      reveal
                      delay={imageIndex * 100}
                      {...projectImage(name)}
                      sizes={imageSizes}
                      alt={`${project.title}: ${section.heading} (${imageIndex + 1})`}
                    />
                  ))}
                </div>
              )}
            </ProjectSectionContent>
          </ProjectSection>
        ))}
        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow center centerMobile noMargin>
              <div className={styles.links}>
                {!!project.liveUrl && (
                  <Button secondary icon="github" href={project.repoUrl}>
                    Source code
                  </Button>
                )}
                {next !== project && (
                  <Button
                    secondary
                    iconEnd="arrow-right"
                    iconHoverShift
                    href={`/projects/${next.slug}`}
                  >
                    {`Next project: ${next.title}`}
                  </Button>
                )}
              </div>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
}
