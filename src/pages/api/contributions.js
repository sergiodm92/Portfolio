const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";

// The contribution calendar is not exposed by the REST API, only by GraphQL v4,
// and GraphQL requires a token even for data that is public on the profile page.
const CONTRIBUTIONS_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const LEVEL_SCALE = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { GITHUB_TOKEN, GITHUB_USERNAME } = process.env;

  if (!GITHUB_TOKEN || !GITHUB_USERNAME) {
    return res.status(500).json({ error: "GitHub credentials not configured" });
  }

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { login: GITHUB_USERNAME },
      }),
    });

    if (!response.ok) {
      console.error("GitHub API responded with", response.status);
      return res.status(502).json({ error: "GitHub request failed" });
    }

    const payload = await response.json();

    // GraphQL reports query-level failures inside a 200 response.
    if (payload.errors?.length) {
      console.error("GitHub GraphQL errors:", payload.errors);
      return res.status(502).json({ error: "GitHub request failed" });
    }

    const calendar =
      payload.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return res.status(404).json({ error: "Contribution calendar not found" });
    }

    const weeks = calendar.weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVEL_SCALE[day.contributionLevel] ?? 0,
      }))
    );

    // The calendar changes at most once a day, so let the CDN serve it.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );

    return res.status(200).json({
      total: calendar.totalContributions,
      weeks,
    });
  } catch (err) {
    console.error("GitHub contributions error:", err);
    return res.status(500).json({ error: "Fetch failed" });
  }
}
