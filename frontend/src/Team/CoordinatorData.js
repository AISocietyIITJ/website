/**
 * COORDINATORS DATA
 * =================
 * This file contains the list of current RAID coordinators displayed on the Team page.
 *
 * HOW TO ADD A NEW COORDINATOR
 * ─────────────────────────────
 * 1. Copy the template below and append it to the array (add a comma after the previous entry).
 * 2. Upload the photo to /public/assets/ and use the path "/assets/your-photo.jpeg".
 * 3. All social fields are optional — remove any field that doesn't apply.
 *
 * FIELD REFERENCE
 * ───────────────
 * id          {number}  — Unique integer. Increment from the last entry.
 * name        {string}  — Full name as you want it displayed.
 * image       {string}  — Path to photo in /public/assets/, e.g. "/assets/photo.jpeg" (optional, initials show without it)
 * linkedin    {string}  — Full LinkedIn profile URL (optional, remove if not available)
 * instagram   {string}  — Full Instagram profile URL (optional, remove if not available)
 * github      {string}  — Full GitHub profile URL (optional, remove if not available)
 *
 * TEMPLATE (copy-paste and fill in):
 * ────────────────────────────────────
 * {
 *   id: 4,
 *   name: "Your Name",
 *   image: "/assets/yourname.jpeg",
 *   linkedin: "https://www.linkedin.com/in/your-profile/",
 *   instagram: "https://www.instagram.com/your_handle",
 *   github: "https://github.com/your-username",
 * },
 */

const CoordinatorData = [
  {
    id: 1,
    name: "Soham Wad",
    image: "/assets/SohamWad.jpg",
    linkedin: "https://www.linkedin.com/in/soham-wad-a7044a318",
    github: "https://github.com/SohamW101",
  },
  {
    id: 2,
    name: "Suhani Shah",
    image: "/assets/SuhaniShah.jpg",
    message: "live forward, learn backward.✌️",
    linkedin: "https://www.linkedin.com/in/suhani-shah08",
    instagram: "https://www.instagram.com/suhanishah896",
    github: "https://github.com/sha-suhani",
  },
  {
    id: 3,
    name: "Abhinav Kumar",
    image: "/assets/AbhinavKumar.jpg",
    message: "If you torture the data long enough, it will confess to anything.",
    linkedin: "https://www.linkedin.com/in/abhinav-kumar-6b50b3322",
  },
];

export default CoordinatorData;
