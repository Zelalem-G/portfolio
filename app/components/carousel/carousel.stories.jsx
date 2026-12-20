import projectManagement from '~/assets/projects/project-management-1-texture.jpg';
import sportzPlaceholder from '~/assets/projects/sportz-1-placeholder.jpg';
import sportz from '~/assets/projects/sportz-1-texture.jpg';
import { Carousel } from '~/components/carousel';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Carousel',
};

export const Images = () => (
  <StoryContainer>
    <Carousel
      style={{ maxWidth: 800, width: '100%' }}
      placeholder={sportzPlaceholder}
      images={[
        {
          src: sportz,
          alt: 'Sportz live match dashboard',
        },
        {
          src: projectManagement,
          alt: 'Project Management SaaS dashboard',
        },
      ]}
      width={1280}
      height={800}
    />
  </StoryContainer>
);
