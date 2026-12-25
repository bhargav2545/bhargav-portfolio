import type { GalleryAssetPreview } from "../../types";

export default [
  {
    title: "Blender-Arbeit 1",
    href: `${import.meta.env.BASE_URL}projects/blender-work-1.mp4`,
    mediaType: "video",
    description: "Blender-Animation",
  },
  {
    title: "Blender-Arbeit 2",
    href: `${import.meta.env.BASE_URL}projects/blender-work-2.mp4`,
    mediaType: "video",
    description: "Blender-Animation",
  },
  {
    title: "Blender-Arbeit 3",
    href: `${import.meta.env.BASE_URL}projects/blender-work-3.mp4`,
    mediaType: "video",
    description: "Blender-Animation",
  },
  {
    title: "Blender-Arbeit 4",
    href: `${import.meta.env.BASE_URL}projects/blender-work-4.mp4`,
    mediaType: "video",
    description: "Blender-Animation",
  },
  {
    title: "Blender-Arbeit 5",
    href: `${import.meta.env.BASE_URL}projects/blender-work-5.mp4`,
    mediaType: "video",
    description: "Blender-Animation",
  },
  {
    title: "Scroll-Animation",
    href: `${import.meta.env.BASE_URL}projects/scrolling-animation.mp4`,
    mediaType: "video",
    description: "Scroll-Animation einer Website",
  },
  {
    title: "Videoprojekt 6",
    href: `${import.meta.env.BASE_URL}projects/video-project-6.mp4`,
    mediaType: "video",
    description: "Videoprojekt",
  },
  {
    title: "Social-Media-Reel",
    href: `${import.meta.env.BASE_URL}projects/social-media-reel.mp4`,
    mediaType: "video",
    description: "Kurzvideo",
  },
  {
    title: "Social-Media-Design",
    href: `${import.meta.env.BASE_URL}projects/social-media-design.jpg`,
    mediaType: "image",
    description: "Social-Media-Grafik",
  },
] as const satisfies GalleryAssetPreview[];
