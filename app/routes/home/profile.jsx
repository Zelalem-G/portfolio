import profileImgLarge from '~/assets/profile-large.jpg';
import profileImgPlaceholder from '~/assets/profile-placeholder.jpg';
import profileImg from '~/assets/profile.jpg';
import profile2ImgLarge from '~/assets/profile-2-large.jpg';
import profile2ImgPlaceholder from '~/assets/profile-2-placeholder.jpg';
import profile2Img from '~/assets/profile-2.jpg';
import profile3ImgLarge from '~/assets/profile-3-large.jpg';
import profile3ImgPlaceholder from '~/assets/profile-3-placeholder.jpg';
import profile3Img from '~/assets/profile-3.jpg';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import { media } from '~/utils/style';
import katakana from './katakana.svg';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m Zelalem, a full-stack software engineer based in Bahir Dar, Ethiopia, studying
      Software Engineering at Bahir Dar University (graduating 2027). I build web apps end
      to end: database schemas, REST and WebSocket APIs with Node.js and PostgreSQL, and
      responsive front ends in React and Next.js. As an intern at EagleLion System
      Technology I led a five-person team building WorkConnect, a local service
      marketplace.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Lately I’m focused on the backend, designing APIs and real-time systems and going
      deeper into Go. I sharpened my problem solving in the{' '}
      <Link href="https://a2sv.org">A2SV</Link> program, and I’m looking for roles where I
      can build reliable backend services. Feel free to drop me a line.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.column}>
              <ProfileText visible={visible} titleId={titleId} />
              <div className={styles.buttons}>
                <Button
                  secondary
                  className={styles.button}
                  data-visible={visible}
                  href="/contact"
                  icon="send"
                >
                  Send me a message
                </Button>
                <Button
                  secondary
                  className={styles.button}
                  data-visible={visible}
                  href="/resume.pdf"
                  icon="download"
                  reloadDocument
                  download="Zelalem_Getahun_Resume.pdf"
                >
                  Download résumé
                </Button>
              </div>
            </div>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About me
                </div>
              </div>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImgPlaceholder}
                  srcSet={`${profileImg} 480w, ${profileImgLarge} 960w`}
                  width={960}
                  height={1280}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Zelalem sitting in an office chair, wearing a black t-shirt"
                />
                <svg className={styles.svg} data-visible={visible} viewBox="0 0 136 766">
                  <use href={`${katakana}#katakana-profile`} />
                </svg>
              </div>
              <div className={styles.gallery}>
                <div className={styles.thumb}>
                  <Image
                    reveal
                    delay={400}
                    placeholder={profile2ImgPlaceholder}
                    srcSet={`${profile2Img} 320w, ${profile2ImgLarge} 640w`}
                    width={640}
                    height={853}
                    sizes="160px"
                    alt="Zelalem smiling in a brown jacket"
                  />
                </div>
                <div className={styles.thumb}>
                  <Image
                    reveal
                    delay={600}
                    placeholder={profile3ImgPlaceholder}
                    srcSet={`${profile3Img} 320w, ${profile3ImgLarge} 640w`}
                    width={640}
                    height={853}
                    sizes="160px"
                    alt="Zelalem standing outdoors in front of a stone building"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
