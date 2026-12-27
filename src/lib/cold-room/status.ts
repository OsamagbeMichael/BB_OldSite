export type RoomStatus = "OK" | "Alert";

/**
 * YOUR PIECE, Osama.
 *
 * Alert when the room is warmer than -15. Otherwise OK.
 * Careful with negative numbers: which is warmer, -11 or -18?
 *
 * Check yourself: npm run test:mine   (done when it shows 4 passed)
 */
export function coldRoomStatus(tempC: number): RoomStatus {
  void tempC; // delete this line when you write the rule
  return "OK";
}
