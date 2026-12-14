YOUTUBE VIDEO LINKS – ORGANIZED DATA

Folder contents:
- One JavaScript file per client-supplied category.
- index.js imports all categories and exports youtubeVideoCategories.
- Links are stored as YouTube video IDs and URLs. Titles were not supplied, so no video titles have been invented.

Use in the React project:
1. Copy this entire folder into: src/data/youtubeVideos
2. Import the list:
   import youtubeVideoCategories from "../../data/youtubeVideos";
   (Adjust the relative path based on the component's location.)
3. Render category.videos and use video.id for thumbnail URLs:
   https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg

Notes:
- Repeated identical links within the same category have been deduplicated to avoid showing the same item twice.
- The same video may still appear in different categories if the client listed it in more than one section.
- Baby Blessings item 25 had no URL, so it is omitted.
- One Google Meet link was supplied as https://youtu.be/E8kvgawaoO (video ID appears shorter than the usual YouTube ID length). Please confirm the correct link with the client before displaying it.
- Three blank Christina Pani entries were omitted.
- The Shorts category includes language notes where provided.
