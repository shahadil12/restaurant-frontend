export function hasFeature(feature: string): boolean {
  if (typeof window === "undefined") return false;

  const raw = localStorage.getItem("user");
  if (!raw) return false;

  try {
    const user = JSON.parse(raw);
    return user.allowedFeatures?.includes(feature);
  } catch {
    return false;
  }
}
