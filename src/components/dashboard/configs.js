export const eventsConfig = {
  name: "events",
  label: "Event",
  titleKey: "title",
  subtitleKey: "date",
  imageKey: "imageUrl",
  fields: [
    { key: "title", label: "Title", required: true },
    { key: "date", label: "Date", type: "date" },
    { key: "location", label: "Location" },
    { key: "imageUrl", label: "Image URL" },
    { key: "description", label: "Description", textarea: true },
  ],
};

export const projectsConfig = {
  name: "projects",
  label: "Project",
  titleKey: "title",
  subtitleKey: "features",
  imageKey: "imageUrl",
  fields: [
    { key: "title", label: "Title", required: true },
    { key: "imageUrl", label: "Image URL" },
    { key: "description", label: "Description", textarea: true },
    { key: "features", label: "Features", textarea: true },
  ],
};

export const vehiclesConfig = {
  name: "vehicles",
  label: "Vehicle",
  titleKey: "name",
  subtitleKey: "tagline",
  imageKey: "imageUrl",
  fields: [
    { key: "name", label: "Name", required: true },
    { key: "tagline", label: "Tagline" },
    { key: "imageUrl", label: "Image URL" },
    { key: "thrusters", label: "Thrusters" },
    { key: "dof", label: "Degrees of Freedom" },
    { key: "depth", label: "Max Depth" },
    { key: "speed", label: "Speed" },
    { key: "endurance", label: "Endurance" },
    { key: "weight", label: "Weight" },
    { key: "mech", label: "Mechanical", textarea: true },
    { key: "elec", label: "Electrical", textarea: true },
    { key: "soft", label: "Software", textarea: true },
  ],
};

export const announcementsConfig = {
  name: "announcements",
  label: "Announcement",
  titleKey: "title",
  subtitleKey: "body",
  imageKey: null,
  fields: [
    { key: "title", label: "Title", required: true },
    { key: "body", label: "Body", textarea: true, required: true },
  ],
};
