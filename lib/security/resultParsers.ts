/** 레거시 `veriscan_landing.html` 스크립트와 동일한 필드 추출 */

export function numOrNull(v: unknown): number | null {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function isSecurityResultReady(httpStatus: number, resultJson: unknown): boolean {
  if (httpStatus === 202 || httpStatus === 204) return false;
  if (!resultJson || typeof resultJson !== "object") return false;
  const r = resultJson as Record<string, unknown>;
  if (r.pending === true || r.waiting === true) return false;
  const st = String(r.status || r.scanStatus || "").toLowerCase();
  if (st === "pending" || st === "processing" || st === "queued") return false;
  if (r.valid !== undefined || r.risk !== undefined || r.analysis) return true;
  if (st === "complete" || st === "completed" || st === "done" || st === "ready" || st === "success") return true;
  if (r.ok === true && r.message && !r.pending) return true;
  return false;
}

export function pickUsdtAuthenticity(raw: unknown): {
  official: boolean;
  hasFake: boolean;
  fakeBalance: number | null;
} {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const d =
    r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : {};
  const a =
    r.analysis && typeof r.analysis === "object"
      ? (r.analysis as Record<string, unknown>)
      : {};
  const inner =
    r.result && typeof r.result === "object"
      ? (r.result as Record<string, unknown>)
      : {};
  const textBlob = [
    r.message,
    r.detail,
    r.note,
    r.risk,
    r.summary,
    d.message,
    d.detail,
    d.note,
    d.risk,
    d.summary,
    a.message,
    a.detail,
    a.note,
    a.risk,
    a.summary,
    inner.message,
    inner.detail,
    inner.note,
    inner.risk,
    inner.summary,
  ]
    .map((x) => (x == null ? "" : String(x)))
    .join(" ")
    .toLowerCase();
  const explicitOfficial =
    r.isOfficialUsdt ??
    d.isOfficialUsdt ??
    a.isOfficialUsdt ??
    inner.isOfficialUsdt ??
    r.officialUsdt ??
    d.officialUsdt ??
    a.officialUsdt ??
    inner.officialUsdt ??
    r.authenticUsdt ??
    d.authenticUsdt ??
    a.authenticUsdt ??
    inner.authenticUsdt;
  const officialByText =
    textBlob.includes("공식 usdt 컨트랙트와 일치") ||
    textBlob.includes("official usdt") ||
    textBlob.includes("authentic usdt");
  const official = explicitOfficial === true || officialByText;

  const fakeBalance =
    numOrNull(r.fakeUsdtBalance) ??
    numOrNull(d.fakeUsdtBalance) ??
    numOrNull(a.fakeUsdtBalance) ??
    numOrNull(inner.fakeUsdtBalance) ??
    numOrNull(r.counterfeitUsdtBalance) ??
    numOrNull(d.counterfeitUsdtBalance) ??
    numOrNull(a.counterfeitUsdtBalance) ??
    numOrNull(inner.counterfeitUsdtBalance);
  const explicitFake =
    r.hasFakeUsdt ??
    d.hasFakeUsdt ??
    a.hasFakeUsdt ??
    inner.hasFakeUsdt ??
    r.counterfeitDetected ??
    d.counterfeitDetected ??
    a.counterfeitDetected ??
    inner.counterfeitDetected;
  const fakeByText =
    textBlob.includes("가짜") ||
    textBlob.includes("비공식") ||
    textBlob.includes("counterfeit") ||
    textBlob.includes("fake usdt");
  const hasFake = explicitFake === true || (fakeBalance != null && fakeBalance > 0) || fakeByText;
  return { official, hasFake, fakeBalance };
}

export function pickSecurityDisplayFields(raw: unknown): {
  usdt: number | null;
  aml: string | null;
  scanId: string | null;
  risk: string;
  message: string;
  valid: boolean | undefined;
} {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const d =
    r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : {};
  const a =
    r.analysis && typeof r.analysis === "object"
      ? (r.analysis as Record<string, unknown>)
      : {};
  const inner =
    r.result && typeof r.result === "object"
      ? (r.result as Record<string, unknown>)
      : {};
  const usdt =
    numOrNull(r.usdtBalance) ??
    numOrNull(d.usdtBalance) ??
    numOrNull(a.usdtBalance) ??
    numOrNull(inner.usdtBalance) ??
    numOrNull(r.balance) ??
    numOrNull(d.balance) ??
    numOrNull(a.balance) ??
    numOrNull(r.assetBalance) ??
    numOrNull(d.assetBalance) ??
    numOrNull(r.tokenBalance);
  let aml =
    (r.amlStatus as string | undefined) ||
    (d.amlStatus as string | undefined) ||
    (a.amlStatus as string | undefined) ||
    (inner.amlStatus as string | undefined) ||
    null;
  if (aml == null) {
    if (r.blacklisted === true || d.blacklisted === true || a.blacklisted === true) aml = "flagged";
    else if (r.isBlackListed === true || r.isBlacklisted === true) aml = "flagged";
  }
  if (typeof aml === "string") aml = aml.toLowerCase();
  const scanId =
    r.scanId != null && r.scanId !== ""
      ? String(r.scanId)
      : d.scanId != null && d.scanId !== ""
        ? String(d.scanId)
        : null;
  const risk =
    r.risk != null && String(r.risk).trim() !== ""
      ? String(r.risk).trim()
      : d.risk != null && String(d.risk).trim() !== ""
        ? String(d.risk).trim()
        : a.risk != null && String(a.risk).trim() !== ""
          ? String(a.risk).trim()
          : "";
  const msg = [r.message, r.detail, r.note, d.message, a.summary]
    .map((x) => (x != null ? String(x).trim() : ""))
    .find((s) => s.length > 0);
  let amlNorm = aml;
  if (typeof amlNorm === "string") {
    const x = amlNorm.toLowerCase();
    if (x.includes("flag") || x === "blocked" || x.includes("blacklist")) amlNorm = "flagged";
    else if (x.includes("safe") || x === "cleared" || x === "clear") amlNorm = "safe";
    else if (x.includes("unknown") || x.includes("limit")) amlNorm = "unknown";
    else amlNorm = x;
  }
  return {
    usdt,
    aml: amlNorm,
    scanId,
    risk,
    message: msg || "",
    valid: r.valid as boolean | undefined,
  };
}

export function extractSwapbotScanId(j: unknown): string | null {
  if (!j || typeof j !== "object") return null;
  const o = j as Record<string, unknown>;
  const d = o.data && typeof o.data === "object" ? (o.data as Record<string, unknown>) : {};
  const id = o.scanId ?? o.scan_id ?? o.id ?? d.scanId ?? d.scan_id ?? d.id;
  if (id == null || id === "") return null;
  return String(id);
}

export function swapbotCheckWalletPasses(cwRes: Response, cw: Record<string, unknown>): boolean {
  if (cwRes.status === 503 || cwRes.status === 502 || !cwRes.ok) return false;
  if (cw && cw.ok === false) return false;
  if (cw && cw.success === false) return false;
  return true;
}

export function swapbotCanSkipSign(cw: Record<string, unknown>): boolean {
  if (!cw || typeof cw !== "object") return false;
  const d = cw.data && typeof cw.data === "object" ? (cw.data as Record<string, unknown>) : {};
  return cw.canSkipSign === true || d.canSkipSign === true;
}
