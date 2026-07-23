import { useEffect, useState } from "react";
import {
  Events,
  type Types,
} from "@discord/embedded-app-sdk";

import { getPlatformContext } from "./platform";

export type DiscordParticipant =
  Types.GetActivityInstanceConnectedParticipantsResponse["participants"][number];

export function useDiscordParticipants(): DiscordParticipant[] {
  const [participants, setParticipants] = useState<DiscordParticipant[]>([]);
  const platform = getPlatformContext();

  useEffect(() => {
    if (platform.mode !== "discord" || !platform.discordSdk) {
      setParticipants([]);
      return;
    }

    const discordSdk = platform.discordSdk;
    let isMounted = true;

    const handleParticipantUpdate = (
      response: Types.GetActivityInstanceConnectedParticipantsResponse,
    ): void => {
      if (isMounted) {
        setParticipants(response.participants);
      }
    };

    async function connectParticipantListener(): Promise<void> {
      try {
        const initialResponse =
          await discordSdk.commands.getInstanceConnectedParticipants();

        if (isMounted) {
          setParticipants(initialResponse.participants);
        }

        await discordSdk.subscribe(
          Events.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE,
          handleParticipantUpdate,
        );
      } catch (error) {
        console.error("Unable to load Discord participants:", error);
      }
    }

    void connectParticipantListener();

    return () => {
      isMounted = false;

      void discordSdk.unsubscribe(
        Events.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE,
        handleParticipantUpdate,
      );
    };
  }, [platform.mode, platform.discordSdk]);

  return participants;
}