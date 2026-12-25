# @liftbay/expo-plugin

Expo config plugin that points [expo-updates](https://docs.expo.dev/versions/latest/sdk/updates/) at Liftbay and sets the update channel for each build.

```sh
npx expo install expo-updates
npm install @liftbay/expo-plugin
```

```json
{
  "expo": {
    "runtimeVersion": { "policy": "appVersion" },
    "plugins": [["@liftbay/expo-plugin", { "updatesUrl": "https://u.liftbay.dev/ota/expo/<project-id>" }]]
  }
}
```

`npx liftbay ota init` adds this for you, with your project's URL.

## Options

| Option | Default | Meaning |
|---|---|---|
| `updatesUrl` | required | The project's expo-updates URL (shown in the Liftbay dashboard under the channel's **Connect your app**) |
| `channel` | `production` | Update channel for local builds |

Liftbay builds set `LIFTBAY_CHANNEL` from the build profile, so each profile's binary asks its own channel for updates. `LIFTBAY_UPDATES_URL` overrides `updatesUrl`.

The plugin sets `updates.url`, the `expo-channel-name` request header, `updates.enableBsdiffPatchSupport` (so devices download a small patch of the JS bundle instead of the whole file; set it to `false` to turn that off) and, if you haven't, a `runtimeVersion` policy of `appVersion`. expo-updates' own prebuild step writes them into `Expo.plist` and `AndroidManifest.xml`.

## License

Apache-2.0
