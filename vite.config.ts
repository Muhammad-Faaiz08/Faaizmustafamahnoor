import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix __dirname for ES modules (required for Vercel)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      'vaul@1.1.2': 'vaul',
      'sonner@2.0.3': 'sonner',
      'recharts@2.15.2': 'recharts',
      'react-resizable-panels@2.1.7': 'react-resizable-panels',
      'react-hook-form@7.55.0': 'react-hook-form',
      'react-day-picker@8.10.1': 'react-day-picker',
      'next-themes@0.4.6': 'next-themes',
      'lucide-react@0.487.0': 'lucide-react',
      'input-otp@1.4.2': 'input-otp',
      'figma:asset/d87316c29304d579293c2177631998bcf20bbcb6.png': path.resolve(__dirname, 'src/assets/d87316c29304d579293c2177631998bcf20bbcb6.png'),
      'figma:asset/d829ded3440d2e10132cbf7d681054e13b0f10b7.png': path.resolve(__dirname, 'src/assets/d829ded3440d2e10132cbf7d681054e13b0f10b7.png'),
      'figma:asset/c5411928cd0626623fa0cfafdc1fd80d127f6f10.png': path.resolve(__dirname, 'src/assets/c5411928cd0626623fa0cfafdc1fd80d127f6f10.png'),
      'figma:asset/b080c395a4af797e0301c9b2aac9ecdf28e2d49d.png': path.resolve(__dirname, 'src/assets/b080c395a4af797e0301c9b2aac9ecdf28e2d49d.png'),
      'figma:asset/ad9cc5c2ed54e4843622f6b1389f26acb837ccb7.png': path.resolve(__dirname, 'src/assets/ad9cc5c2ed54e4843622f6b1389f26acb837ccb7.png'),
      'figma:asset/a15c471971258e9bf0e4040ffd1e2cd4ff3efba0.png': path.resolve(__dirname, 'src/assets/a15c471971258e9bf0e4040ffd1e2cd4ff3efba0.png'),
      'figma:asset/8e96ac9803ebf014bf8de9304fb53cc5b0628030.png': path.resolve(__dirname, 'src/assets/8e96ac9803ebf014bf8de9304fb53cc5b0628030.png'),
      'figma:asset/70ebef4411755a1efb6d53dc98c346ea82ef53bc.png': path.resolve(__dirname, 'src/assets/70ebef4411755a1efb6d53dc98c346ea82ef53bc.png'),
      'figma:asset/6693889e9e58f2e9dfe927ecfa8dd33e0a470b66.png': path.resolve(__dirname, 'src/assets/6693889e9e58f2e9dfe927ecfa8dd33e0a470b66.png'),
      'figma:asset/611b900dcedc50d480f70e2ca95b43a125d4b6e5.png': path.resolve(__dirname, 'src/assets/611b900dcedc50d480f70e2ca95b43a125d4b6e5.png'),
      'figma:asset/5c73f1f02e90941b450142df30fde737e910d4e0.png': path.resolve(__dirname, 'src/assets/5c73f1f02e90941b450142df30fde737e910d4e0.png'),
      'figma:asset/459a695befeb9b9234629e655dbb8783b06d7042.png': path.resolve(__dirname, 'src/assets/459a695befeb9b9234629e655dbb8783b06d7042.png'),
      'figma:asset/39b4048998d70a7156aa2857e313661b9d0608ba.png': path.resolve(__dirname, 'src/assets/39b4048998d70a7156aa2857e313661b9d0608ba.png'),
      'figma:asset/03ca5f0c1d865efcbef45d3fa007b4d0ce4ed256.png': path.resolve(__dirname, 'src/assets/03ca5f0c1d865efcbef45d3fa007b4d0ce4ed256.png'),
      'embla-carousel-react@8.6.0': 'embla-carousel-react',
      'cmdk@1.1.1': 'cmdk',
      'class-variance-authority@0.7.1': 'class-variance-authority',
      '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
      '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
      '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
      '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
      '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
      '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
      '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
      '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
      '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
      '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
      '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
      '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
      '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
      '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
      '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
      '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
      '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
      '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
      '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
      '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
      '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
      '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
      '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
