import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'nan-peru',
  webDir: 'www',

  plugins: {
    Keyboard: {
      resize: 'none'
    }
  }
};

export default config;