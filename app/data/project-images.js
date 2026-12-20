// Looks up the files made by `npm run project-image` by image name.
import manifest from '~/assets/projects/manifest.json';

const files = import.meta.glob('../assets/projects/*.jpg', { eager: true, import: 'default' });

function file(name) {
  return files[`../assets/projects/${name}.jpg`];
}

function entry(name) {
  const info = manifest[name];
  if (!info) {
    throw new Error(
      `No project image named "${name}". Create it with: npm run project-image -- "<screenshot>" ${name}`
    );
  }
  return info;
}

/** Props for <Image>/<ProjectImage>: case-study image at its original aspect ratio. */
export function projectImage(name) {
  const { width, height, largeWidth } = entry(name);
  return {
    srcSet: `${file(name)} ${width}w, ${file(`${name}-large`)} ${largeWidth}w`,
    placeholder: file(`${name}-placeholder`),
    width,
    height,
  };
}

/** Texture for the 3D laptop model (16:10 crop). */
export function projectTexture(name) {
  const { textureLargeWidth } = entry(name);
  return {
    srcSet: `${file(`${name}-texture`)} 1280w, ${file(`${name}-texture-large`)} ${textureLargeWidth}w`,
    placeholder: file(`${name}-placeholder`),
  };
}
