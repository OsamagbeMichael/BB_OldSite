export type RoomStatus = "OK" | "Alert";

const LIMIT = -15; // the warmest the room may get, in °C

/** Alert when the room is warmer than the limit. Otherwise OK. */
export function coldRoomStatus(tempC: number): RoomStatus {
  return tempC > LIMIT ? "Alert" : "OK";
}
