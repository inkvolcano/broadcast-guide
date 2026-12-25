/* The articles of Teradek's online manual that this guide uses. */
const PAGE = {
  q2: ['Node II Quick Start Guide', '1530233-node-ii-quick-start-guide'], qc: ['Node II CBRS Quick Start Guide', '1702234-node-ii-cbrs-quick-start-guide'], q5: ['Node 5G Quick Start Guide', '1702238-node-5g-quick-start-guide'],
  nm: ['Node Manager Reference Guide', '1875189-node-manager-reference-guide'], comp: ['Node II compatibility', '1586395-node-ii-compatibility'], sony: ['Configuring the Teradek Node for Sony ENG Camcorders', '1875192-configuring-the-teradek-node-for-sony-eng-camcorders'],
  dual: ['Dual Link with Sony PXW-Z280 and PXW-Z750', '1875203-enable-dual-link-with-sony-pxw-z280-pxw-z750-to-sony-c3-portal-with-teradek-node-ii-5g'], mb5: ['MBN Profile Support for Node 5G-Q', '1877557-mbn-profile-support-for-node-5g-q'], mb2: ['MBN Profile Support for Node II', '1877561-mbn-profile-support-for-node-ii'], mbc: ['MBN Profile Support for Node II CBRS', '1877562-mbn-profile-support-for-node-ii-cbrs']
}, PAGE_URL = k => 'https://guide.teradek.com/a/' + PAGE[k][1];
