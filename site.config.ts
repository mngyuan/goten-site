// Everything about the site that changes without a code change: store links,
// contact address and the publisher's name. An empty store link hides its
// badge; never put a placeholder such as '#' here.
export const siteConfig = {
  name: 'Goten',
  nameJa: '五点',
  url: 'https://goten.mngyuan.com',
  description:
    'Write 5 things you did every day to learn Japanese, with a dictionary that searches as you type.',
  supportEmail: 'goten@mngyuan.com',
  // The person who publishes the app, named in the privacy policy as an
  // individual developer (sole trader) in the UK. Left empty until the owner
  // gives the name to use.
  operator: '',
  stores: {
    appStore: '',
    googlePlay: '',
  },
} as const;

export const supportMailto = `mailto:${siteConfig.supportEmail}?subject=Goten%20support`;
