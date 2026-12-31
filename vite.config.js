// GitHub Pages serves static files. Keep the production policy out of Vite's dev client.
export default {
  plugins: [{
    name: 'pages-csp',
    apply: 'build',
    transformIndexHtml() {
      return [{
        tag: 'meta',
        injectTo: 'head-prepend',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content: "default-src 'none'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src https://api.github.com; base-uri 'none'; form-action 'none'",
        },
      }];
    },
  }],
};
