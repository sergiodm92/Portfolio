// Work experience data — single source of truth for dates, companies and roles.
// Used by the Experience section (timeline) and the Hero (years of experience).

export const careerStartDate = new Date("2021-07-01T00:00:00");

export const calculateMonths = (startDate, endDate) => {
  let monthDifference = (endDate.getFullYear() - startDate.getFullYear()) * 12;
  monthDifference -= startDate.getMonth();
  monthDifference += endDate.getMonth();

  if (endDate.getDate() < startDate.getDate()) {
    monthDifference--;
  }

  if (monthDifference < 12) {
    return monthDifference + " months";
  }

  const years = Math.floor(monthDifference / 12);
  const remainingMonths = monthDifference % 12;
  if (remainingMonths === 0) {
    return years + " year" + (years > 1 ? "s" : "");
  }
  return (
    years +
    " year" +
    (years > 1 ? "s" : "") +
    " and " +
    remainingMonths +
    " month" +
    (remainingMonths > 1 ? "s" : "")
  );
};

// Whole years since career start (for the "X+ years" hero badge)
export const getYearsOfExperience = () => {
  const now = new Date();
  let years = now.getFullYear() - careerStartDate.getFullYear();
  if (
    now.getMonth() < careerStartDate.getMonth() ||
    (now.getMonth() === careerStartDate.getMonth() &&
      now.getDate() < careerStartDate.getDate())
  ) {
    years--;
  }
  return years;
};

// Total experience as a human string ("4 years and 11 months")
export const getTotalExperience = () => calculateMonths(careerStartDate, new Date());

// Timeline entries, newest first.
// startDate/endDate (endDate null = present) drive the duration calculation;
// period is the literal label shown before the duration. Entries with a
// fixed duration already baked into `period` set `startDate: null`.
export const experienceData = [
  {
    id: "involve",
    company: "Involve, LLC",
    role: "React Developer",
    descriptionKey: "Experiences.involve",
    badge: "Full-time · Remote",
    badgeKey: "Engineer.experience.badges.fullTimeRemote",
    period: "08/2025-now",
    startDate: new Date("2025-08-01T00:00:00"),
    endDate: null,
    side: "left",
    logo: {
      src: "/images/logos/involve.png",
      alt: "Involve LLC",
      zoomClass: "scale-[1.1]",
    },
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full Stack Developer",
    descriptionKey: "Experiences.freelance",
    period: "2021-now",
    startDate: new Date("2021-07-01T00:00:00"),
    endDate: null,
    side: "right",
    logo: {
      src: "/images/logos/freelance.jpg",
      alt: "Freelance",
    },
  },
  {
    id: "bussinesShop",
    company: "Bussines Shop",
    role: "Full Stack Developer",
    descriptionKey: "Experiences.bussinesShop",
    period: "06/2023-01/2025",
    startDate: new Date("2023-05-01T00:00:00"),
    endDate: new Date("2025-01-31T00:00:00"),
    side: "right",
    logo: {
      src: "/images/logos/logo-bsp.png",
      alt: "Bussines Shop",
      large: true,
    },
  },
  {
    id: "branak",
    company: "Branak",
    role: "Jr. Front-End Developer",
    descriptionKey: "Experiences.branak",
    period: "2023-23 (2 months)",
    startDate: null,
    endDate: null,
    side: "left",
    logo: {
      src: "/images/logos/branak.png",
      alt: "Branak",
    },
  },
  {
    id: "globalLogic",
    company: "Global Logic",
    role: "Jr. Full Stack developer",
    descriptionKey: "Experiences.globalLogic",
    period: "2022-23 (8 months)",
    startDate: null,
    endDate: null,
    side: "right",
    logo: {
      src: "/images/logos/globallogic.png",
      alt: "Global Logic",
    },
  },
];
