export const social = [
  { url: "mailto:sutharbhargav13@gmail.com", name: "mail" },
  { url: "https://github.com/bhargav2545", name: "github" },
  { url: "https://www.linkedin.com/in/bhargav-suthar-336a60379/", name: "linkedin" },
  //{ url: "https://www.instagram.com/davidhckh/", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" }[];
