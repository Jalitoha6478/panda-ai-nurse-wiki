import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import ArchDiagram from './components/ArchDiagram.vue';
import ImageGallery from './components/ImageGallery.vue';
import ModeSwitch from './components/ModeSwitch.vue';
import PandaCallout from './components/PandaCallout.vue';
import PhoneMockup from './components/PhoneMockup.vue';
import StatusBadge from './components/StatusBadge.vue';
import TechDetail from './components/TechDetail.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ModeSwitch', ModeSwitch);
    app.component('TechDetail', TechDetail);
    app.component('StatusBadge', StatusBadge);
    app.component('PandaCallout', PandaCallout);
    app.component('PhoneMockup', PhoneMockup);
    app.component('ImageGallery', ImageGallery);
    app.component('ArchDiagram', ArchDiagram);
  }
} satisfies Theme;
