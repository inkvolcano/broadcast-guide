/* The articles of Teradek's online manual that this guide uses. */
const PAGE = {
  q1: ['Serv 4K Quick Start Guide', '1547694-serv-4k-quick-start-guide'], q2: ['Serv 4K (2024) Quick Start Guide', '1730278-serv-4k-2024-quick-start-guide'], qm: ['Serv Micro Quick Start Guide', '1566270-serv-micro-quick-start-guide'],
  b1: ['Serv 4K, front and back', '1595260-serv-4k'], b2: ['Serv 4K (2024), front and back', '1758728-serv-4k-2024'], bm: ['Serv Micro, front and back', '1595262-serv-micro'],
  conn: ['Connect to a Network', '1594966-connect-to-a-network'], mount: ['Mounting', '1594967-mounting'], rec0: ['Recording (2023)', '1595254-recording'], cams: ['Supported Cameras for Teradek C2C Encoders', '1603979-supported-cameras-for-teradek-c2c-encoders'], app: ['Serv Manager App', '1595305-serv-manager-app'],
  acc: ['Accounts: Teradek Cloud', '2001826-accounts-teradek-cloud'], c2c: ['Accounts: Camera to Cloud', '2001828-accounts-camera-to-cloud'], enc: ['Encoder Configuration', '2001456-encoder-configuration'], str: ['Streaming', '2001829-streaming'], rec: ['Recording', '2001830-recording'], net: ['Network', '2001833-network'], sys: ['System Settings', '2001834-system-settings'], mnt: ['Maintenance', '2001835-maintenance'],
  s1: ['Serv 4K specifications', '1636205-serv-4k'], sm: ['Serv Micro specifications', '1774333-serv-micro']
}, PAGE_URL = k => 'https://guide.teradek.com/a/' + PAGE[k][1];
