/**
 * Liftbay config plugin for expo-updates.
 *
 *   plugins: [["@liftbay/expo-plugin", { "updatesUrl": "https://u.liftbay.dev/ota/expo/<projectId>" }]]
 *
 * Signed updates: `liftbay update signing init` adds `"codeSigningCertificate": "./certs/liftbay-certificate.pem"`.
 * The certificate is embedded in the app, which then accepts only updates signed with your private key.
 *
 * The channel is chosen per build: Liftbay builds set LIFTBAY_CHANNEL from the build profile
 * (production, preview, …). Local builds can set it too; it defaults to "production".
 * expo-updates' own prebuild step then writes these values into Expo.plist and AndroidManifest.xml.
 */
module.exports = function withLiftbay(config, props = {}) {
  const updatesUrl = process.env.LIFTBAY_UPDATES_URL || props.updatesUrl;
  if (!updatesUrl) {
    throw new Error('@liftbay/expo-plugin: missing "updatesUrl". Run `liftbay ota init` to configure it.');
  }
  const channel = process.env.LIFTBAY_CHANNEL || props.channel || "production";

  config.updates = {
    ...config.updates,
    url: updatesUrl,
    enabled: config.updates?.enabled ?? true,
    checkAutomatically: config.updates?.checkAutomatically ?? "ON_LOAD",
    fallbackToCacheTimeout: config.updates?.fallbackToCacheTimeout ?? 0,
    // Download a small binary patch of the JS bundle instead of the whole file (expo-updates 0.29+/SDK 55,
    // on by default from SDK 56). The app falls back to the whole file if a patch can't be applied.
    enableBsdiffPatchSupport: config.updates?.enableBsdiffPatchSupport ?? true,
    requestHeaders: { ...config.updates?.requestHeaders, "expo-channel-name": channel },
    ...(props.codeSigningCertificate
      ? {
          codeSigningCertificate: props.codeSigningCertificate,
          codeSigningMetadata: { keyid: "main", alg: "rsa-v1_5-sha256", ...props.codeSigningMetadata },
        }
      : {}),
  };
  if (!config.runtimeVersion) config.runtimeVersion = { policy: "appVersion" };
  config.extra = { ...config.extra, liftbay: { ...config.extra?.liftbay, channel } };
  return config;
};
