
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/Version_4.1"
  },
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 20022, hash: '72fd8d37898e24e438e37ac2b132a5770abcd6463a65b7d694fc427cc34a3c17', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15718, hash: '210f5d805bee786eccd1dd8966eccef82001aab0c1309a16111f0584ea783b18', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'Version_4.1/index.html': {size: 240, hash: 'db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192', text: () => import('./assets-chunks/Version_4_1_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 31242, hash: '9aaa2c92370566d0763ef7836c0e3f54b8f649cfb442d4bb0c5897f1cebb0f07', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'styles-RC4HHJZP.css': {size: 237334, hash: '7ojynkFf4VY', text: () => import('./assets-chunks/styles-RC4HHJZP_css.mjs').then(m => m.default)}
  },
};
