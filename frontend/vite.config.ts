import {defineConfig} from 'vite';
export default defineConfig({build:{outDir:'../custom_components/aeris/frontend',emptyOutDir:false,target:'es2022',lib:{entry:'src/panel.ts',formats:['es'],fileName:()=>'aeris-panel.js'}}});
