import { useEffect, useState } from "react";
import { profile as bundled, type Profile } from "../data/profile";

/**
 * Renders instantly from the bundled snapshot, then refreshes from
 * GET /api/profile when the backend is reachable.
 */
export function useProfile(): Profile {
  const [profile, setProfile] = useState<Profile>(bundled);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/profile", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        // Only accept a payload in the current shape, so a stale API can't
        // replace fresh bundled content with an older schema.
        if (
          data &&
          typeof data.name === "string" &&
          Array.isArray(data.skills) &&
          Array.isArray(data.projects) &&
          data.projects.every((p: { bullets?: unknown }) => Array.isArray(p.bullets))
        ) {
          setProfile(data);
        }
      })
      .catch(() => {
        /* offline or static preview — bundled data is already rendered */
      });
    return () => controller.abort();
  }, []);

  return profile;
}
