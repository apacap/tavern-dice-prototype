import { getPlatformContext } from "../platform/platform";
import { useDiscordParticipants } from "../platform/useDiscordParticipants";

export function DiscordParticipants() {
  const platform = getPlatformContext();
  const participants = useDiscordParticipants();

  if (platform.mode !== "discord") {
    return null;
  }

  const displayNames = participants.map(
    (participant) =>
      participant.global_name ??
      participant.username,
  );

  return (
    <section className="discord-participants">
      <div className="discord-participants__status">
        {participants.length < 2
          ? "Waiting for an opponent…"
          : `${participants.length} players connected`}
      </div>

      {displayNames.length > 0 && (
        <div className="discord-participants__names">
          {displayNames.slice(0, 2).map((name, index) => (
            <span
              className="discord-participants__player"
              key={`${name}-${index}`}
            >
              {name}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}