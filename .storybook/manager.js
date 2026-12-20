import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: './icon.svg',
    brandTitle: 'Zelalem Getahun Components',
    brandUrl: 'https://zelalem-portfolio.pages.dev',
  },
});
