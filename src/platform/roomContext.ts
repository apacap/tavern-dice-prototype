import { DiscordSDK } from "@discord/embedded-app-sdk";

export type RoomSource = "discord" | "browser-link" | "local";

const LOCAL_ROOM_ID = "local-open-table";

let discordSdk: DiscordSDK | null = null;

function getDiscordSdk(): DiscordSDK | null {
  const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID;

  if (!clientId || typeof window === "undefined") {
    return null;
  }

  if (!discordSdk) {
    discordSdk = new DiscordSDK(clientId);
  }

  return discordSdk;
}

function getDiscordRoomId(): string | null {
  const sdk = getDiscordSdk();
  const instanceId = sdk?.instanceId;

  if (typeof instanceId !== "string") {
    return null;
  }

  const cleanedInstanceId = instanceId.trim();

  return cleanedInstanceId.length > 0 ? cleanedInstanceId : null;
}

function getBrowserRoomId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const searchParameters = new URLSearchParams(window.location.search);
  const roomParameter = searchParameters.get("room");

  if (!roomParameter) {
    return null;
  }

  const cleanedRoomId = roomParameter.trim();

  return cleanedRoomId.length > 0 ? cleanedRoomId : null;
}

export function getSharedRoomId(): string {
  const discordRoomId = getDiscordRoomId();

  if (discordRoomId) {
    return discordRoomId;
  }

  const browserRoomId = getBrowserRoomId();

  if (browserRoomId) {
    return browserRoomId;
  }

  return LOCAL_ROOM_ID;
}

export function getRoomSource(): RoomSource {
  if (getDiscordRoomId()) {
    return "discord";
  }

  if (getBrowserRoomId()) {
    return "browser-link";
  }

  return "local";
}

export function isDiscordActivityRoom(): boolean {
  return getRoomSource() === "discord";
}

export function isSharedBrowserRoom(): boolean {
  return getRoomSource() === "browser-link";
}

export function isLocalRoom(): boolean {
  return getRoomSource() === "local";
}

export function getRoomDiagnostics() {
  return {
    roomId: getSharedRoomId(),
    source: getRoomSource(),
    discordClientIdPresent: Boolean(
      import.meta.env.VITE_DISCORD_CLIENT_ID,
    ),
    discordInstanceId: getDiscordRoomId(),
    browserRoomId: getBrowserRoomId(),
    currentUrl:
      typeof window !== "undefined" ? window.location.href : null,
  };
}