/*
  Richard Bilton site: media list.
  To add a photo: put the full-size file and a small copy (-sm) in media/photos/,
  then add a line to PHOTOS. Optional pos: "x% y%" picks the part of the photo the square-ish tile shows. To add a video: put an .mp4 in media/videos/
  (and optionally a poster image), then add a line to VIDEOS. Add vertical: true for phone-shot portrait clips.
  Entries without a src show as "coming soon" placeholders.
*/
window.PHOTOS = [
  { src: "media/photos/richard-01.jpg", sm: "media/photos/richard-01-sm.jpg", alt: "Richard holding a glass, mid-song in front of the karaoke screen" },
  { src: "media/photos/richard-02.jpg", sm: "media/photos/richard-02-sm.jpg", alt: "Richard singing, glass in hand, lyrics on the screen behind him" },
  { src: "media/photos/richard-03.jpg", sm: "media/photos/richard-03-sm.jpg", alt: "Richard from behind, reading the lyrics on the karaoke screen" },
  { src: "media/photos/richard-04.jpg", sm: "media/photos/richard-04-sm.jpg", alt: "Richard (in glasses) with friends, dancing and singing along at a night out", pos: "68% 40%" }
];

window.VIDEOS = [
  { src: "media/videos/richard-video-04.mp4", poster: "media/videos/richard-video-04-poster.jpg", title: "On stage, live duet" },
  { src: "media/videos/richard-video-01.mp4", poster: "media/videos/richard-video-01-poster.jpg", title: "Night out, singing along", vertical: true },
  { src: "media/videos/richard-video-02.mp4", poster: "media/videos/richard-video-02-poster.jpg", title: "Singing together at home", vertical: true },
  { src: "media/videos/richard-video-03.mp4", poster: "media/videos/richard-video-03-poster.jpg", title: "Duet at home", vertical: true }
];
