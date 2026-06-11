import dynamic from "next/dynamic";

/**
 * Registry of available landing models.
 *
 * Each entry maps an id to a lazily-loaded page component, so only the
 * active landing ends up in the client bundle. To add a new model:
 *
 *   1. Create `src/landings/<id>/index.js` exporting the full page component.
 *   2. Register it here with a name and description.
 *   3. Point `ACTIVE_LANDING` (src/config/landing.config.js) at the new id.
 */
export const LANDINGS = {
  classic: {
    name: "Classic",
    description: "Original portfolio landing with loader, navbar and footer.",
    Component: dynamic(() => import("./classic")),
  },
  engineer: {
    name: "Engineer",
    description:
      "Professional engineering landing — clean architecture, scalability and security focused.",
    Component: dynamic(() => import("./engineer")),
  },
};

export const resolveLanding = (id) => LANDINGS[id] ?? LANDINGS.classic;
