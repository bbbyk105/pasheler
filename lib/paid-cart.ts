const CLEARED_KEY = "cartClearedSessions";

/**
 * 支払い済みの注文で、カートを空にしてよいか。注文につき一度だけ true を返す。
 * 完了の画面はあとから開き直せるので、空にした注文を覚えておき、次に入れた商品を消さない
 */
export function claimCartClear(
  sessionId: string,
  storage: Pick<Storage, "getItem" | "setItem">
): boolean {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(CLEARED_KEY) ?? "[]");
    const cleared = Array.isArray(parsed) ? parsed : [];
    if (cleared.includes(sessionId)) return false;
    storage.setItem(
      CLEARED_KEY,
      JSON.stringify([...cleared, sessionId].slice(-20))
    );
    return true;
  } catch {
    return false;
  }
}
