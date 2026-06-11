/**
 * Landing variant configuration.
 *
 * The portfolio supports multiple interchangeable landing models.
 * Each model lives under `src/landings/<id>/` and is registered in
 * `src/landings/registry.js`.
 *
 * To switch models, change ACTIVE_LANDING below, or set the
 * NEXT_PUBLIC_LANDING environment variable (takes precedence):
 *
 *   NEXT_PUBLIC_LANDING=classic npm run dev
 *
 * Available models:
 *   - "classic"  — original landing (loader + navbar + sections)
 *   - "engineer" — blueprint/terminal landing, dark-first, engineering-focused
 */
export const ACTIVE_LANDING = process.env.NEXT_PUBLIC_LANDING || "engineer";
