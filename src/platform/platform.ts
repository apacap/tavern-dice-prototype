import { DiscordSDK } from "@discord/embedded-app-sdk";

export type RuntimeMode = "browser" | "discord";

export type PlatformContext = {
  mode: RuntimeMode;
  discordSdk: DiscordSDK | null;
  instanceId: string | null;
  channelId: string | null;
  guildId: string | null;
};

let currentContext: PlatformContext = {
  mode: "browser",
  discordSdk: null,
  instanceId: null,
  channelId: null,
  guildId: null,
};

function getRuntimeMode(): RuntimeMode {
  return import.meta.env.VITE_RUNTIME === "discord"
    ? "discord"
    : "browser";
}

export async function initializePlatform(): Promise<PlatformContext> {
  const mode = getRuntimeMode();

  if (mode === "browser") {
    currentContext = {
      mode: "browser",
      discordSdk: null,
      instanceId: null,
      channelId: null,
      guildId: null,
    };

    return currentContext;
  }

  const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID;

  if (!clientId) {
    throw new Error(
      "VITE_DISCORD_CLIENT_ID is missing from the Discord environment file.",
    );
  }

  const discordSdk = new DiscordSDK(clientId);

  await discordSdk.ready();

  currentContext = {
    mode: "discord",
    discordSdk,
    instanceId: discordSdk.instanceId ?? null,
    channelId: discordSdk.channelId ?? null,
    guildId: discordSdk.guildId ?? null,
  };

  console.log("Discord Activity SDK is ready.", {
    instanceId: currentContext.instanceId,
    channelId: currentContext.channelId,
    guildId: currentContext.guildId,
  });

  return currentContext;
}

export function getPlatformContext(): PlatformContext {
  return currentContext;
}