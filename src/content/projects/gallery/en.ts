import type { GalleryAssetPreview } from "../../types";

export default [
  {
    title: "Blender Work 1",
    href: `${import.meta.env.BASE_URL}projects/blender-work-1.mp4`,
    mediaType: "video",
    description: "Blender animation",
  },
  {
    title: "Blender Work 2",
    href: `${import.meta.env.BASE_URL}projects/blender-work-2.mp4`,
    mediaType: "video",
    description: "Blender animation",
  },
  {
    title: "Blender Work 3",
    href: `${import.meta.env.BASE_URL}projects/blender-work-3.mp4`,
    mediaType: "video",
    description: "Blender animation",
  },
  {
    title: "Blender Work 4",
    href: `${import.meta.env.BASE_URL}projects/blender-work-4.mp4`,
    mediaType: "video",
    description: "Blender animation",
  },
  {
    title: "Blender Work 5",
    href: `${import.meta.env.BASE_URL}projects/blender-work-5.mp4`,
    mediaType: "video",
    description: "Blender animation",
  },
  {
    title: "Scrolling Animation",
    href: `${import.meta.env.BASE_URL}projects/scrolling-animation.mp4`,
    mediaType: "video",
    description: "Scrolling website animation",
  },
  {
    title: "Video Project 6",
    href: `${import.meta.env.BASE_URL}projects/video-project-6.mp4`,
    mediaType: "video",
    description: "Video project",
  },
  {
    title: "Social Media Reel",
    href: `${import.meta.env.BASE_URL}projects/social-media-reel.mp4`,
    mediaType: "video",
    description: "Short-form video",
  },
  {
    title: "Social Media Design",
    href: `${import.meta.env.BASE_URL}projects/social-media-design.jpg`,
    mediaType: "image",
    description: "Social media graphic",
  },
] as const satisfies GalleryAssetPreview[];
