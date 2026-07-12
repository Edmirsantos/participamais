import { AccessToken } from "livekit-server-sdk";

export async function createLiveKitToken(input: {
  identity: string;
  name: string;
  roomName: string;
}): Promise<string> {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;

  if (!apiKey || !apiSecret) {
    throw new Error("LIVEKIT_NOT_CONFIGURED");
  }

  const token = new AccessToken(apiKey, apiSecret, {
    identity: input.identity,
    name: input.name,
    ttl: "2h"
  });
  token.addGrant({ roomJoin: true, room: input.roomName, canPublish: false });

  return token.toJwt();
}
