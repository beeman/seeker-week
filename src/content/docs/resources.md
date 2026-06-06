---
description: Official docs, SDKs, support channels, and publishing links.
title: Resources
---

## Official Solana Mobile

- [Build and Sign an APK](https://docs.solanamobile.com/dapp-store/build-and-sign-an-apk)
- [Build on Seeker](https://buildonseeker.com/)
- [dApp Store overview](https://docs.solanamobile.com/dapp-store/intro)
- [Expo dApp setup](https://docs.solanamobile.com/react-native/expo)
- [Mobile Wallet Adapter](https://docs.solanamobile.com/developers/mobile-wallet-adapter)
- [Mobile Wallet Adapter for Web Apps](https://docs.solanamobile.com/get-started/web/apps)
- [Publisher Portal](https://publish.solanamobile.com/)
- [Publishing a Web App on the dApp Store](https://docs.solanamobile.com/recipes/general/publishing-a-web-app)
- [Seeker overview](https://docs.solanamobile.com/solana-mobile-stack/seeker)
- [Submit a new app](https://docs.solanamobile.com/dapp-store/submit-new-app)

## SDKs and repos

- [Mobile Wallet Adapter GitHub repo](https://github.com/solana-mobile/mobile-wallet-adapter)
- [Solana Mobile Stack SDK](https://github.com/solana-mobile/solana-mobile-stack-sdk)

## Support

- [Solana Mobile Discord](https://discord.gg/solanamobile)

Ask for the Developer role and use `#dev-answers` for dApp Store or SDK questions.

## Useful checks

```bash
adb devices
java -version
node --version
```

```ts
import { transact } from "@solana-mobile/mobile-wallet-adapter-protocol-web3js";

const result = await transact(async (wallet) => {
  const authorization = await wallet.authorize({
    chain: "solana:devnet",
    identity: {
      name: "Seeker Week Demo",
      uri: "https://beeman.github.io/seeker-week/",
    },
  });

  return authorization.accounts[0].address;
});
```
