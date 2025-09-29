module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@/components': './src/components',
          '@/utils': './src/utils',
          '@/services': './src/services',
          '@/types': './src/types',
          '@/app': './src/app',
        },
      },
    ],
  ],
};
