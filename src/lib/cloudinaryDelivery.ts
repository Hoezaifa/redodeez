/**
 * Centralized Cloudinary image delivery optimization helper.
 *
 * Applies strictly three fixed maximum widths (`thumbnail`, `card`, `detail`)
 * using separate slash-delimited Cloudinary transformation components:
 *   `/c_limit,w_<width>/q_auto/f_auto/`
 *
 * Design guarantees:
 * - Only transforms `res.cloudinary.com` `image/upload` URLs on allowlisted clouds
 *   (`okcxaese`). Legacy `dsjnjbsgi` URLs pass through unchanged until ownership
 *   and quota are confirmed.
 * - Preserves cloud name, version, public ID, and original filename.
 * - Never crops, upscales, or flattens transparency (`c_limit` + `q_auto/f_auto`).
 * - Detects existing transformations and avoids double-transforming.
 * - Returns non-Cloudinary, self-hosted, data/blob URIs, and unsupported URLs unchanged.
 * - Never mutates source product data or stored cart/order URLs.
 */

export type CloudinaryDeliveryPreset = "thumbnail" | "card" | "detail";

export const CLOUDINARY_DELIVERY_PRESETS: Readonly<Record<CloudinaryDeliveryPreset, number>> = {
  thumbnail: 160,
  card: 600,
  detail: 1200,
};

export const ALLOWED_CLOUDINARY_CLOUDS: ReadonlySet<string> = new Set([
  "okcxaese",
]);

const VERSION_SEGMENT_RE = /^v\d+$/;
const TRANSFORM_TOKEN_RE =
  /^(?:[a-z]{1,3}|ar|bo|co|dn|dpr|du|eo|fl|fps|if|ki|pg|so|sp|vc|vs)_[A-Za-z0-9.:-]+$/;

function isTransformationSegment(segment: string): boolean {
  if (!segment) return false;
  const tokens = segment.split(",");
  return tokens.length > 0 && tokens.every((token) => TRANSFORM_TOKEN_RE.test(token));
}

function hasExistingTransformations(afterUploadSegments: string[]): boolean {
  const versionIdx = afterUploadSegments.findIndex((seg) => VERSION_SEGMENT_RE.test(seg));
  if (versionIdx > 0) {
    // One or more segments appear between /image/upload/ and /v<version>/
    return true;
  }
  if (versionIdx === 0) {
    return false;
  }
  // No version segment — check if the leading segment is a transformation component
  return afterUploadSegments.length > 1 && isTransformationSegment(afterUploadSegments[0]);
}

/**
 * Returns an optimized Cloudinary delivery URL for the given display preset,
 * or returns the input URL unchanged if it is not an eligible untransformed
 * Cloudinary `image/upload` URL.
 */
export function getOptimizedCloudinaryUrl(
  url: string | null | undefined,
  preset: CloudinaryDeliveryPreset,
): string {
  if (!url) return "";

  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return url;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return url;
  }

  if (
    (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
    parsed.hostname !== "res.cloudinary.com"
  ) {
    return url;
  }

  const segments = parsed.pathname.split("/").filter(Boolean);
  // Expected: [cloudName, "image", "upload", ...rest]
  if (segments.length < 4) return url;

  const [cloudName, resourceType, deliveryType, ...rest] = segments;
  if (
    !ALLOWED_CLOUDINARY_CLOUDS.has(cloudName) ||
    resourceType !== "image" ||
    deliveryType !== "upload"
  ) {
    return url;
  }

  if (hasExistingTransformations(rest)) {
    return url;
  }

  const maxWidth = CLOUDINARY_DELIVERY_PRESETS[preset];
  const transformationPath = `c_limit,w_${maxWidth}/q_auto/f_auto`;

  return `${parsed.origin}/${cloudName}/image/upload/${transformationPath}/${rest.join("/")}${parsed.search}${parsed.hash}`;
}
