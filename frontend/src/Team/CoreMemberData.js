/**
 * CORE MEMBERS DATA
 * =================
 * This file contains the list of current RAID core members displayed on the Team page.
 *
 * HOW TO ADD A NEW CORE MEMBER
 * ─────────────────────────────
 * 1. Copy the template below and append it to the array (add a comma after the previous entry).
 * 2. Upload the photo to /public/assets/ and use the path "/assets/your-photo.jpeg".
 * 3. The "message" field is a short personal quote — keep it brief and fun.
 * 4. All social fields are optional — remove any field that doesn't apply.
 *
 * FIELD REFERENCE
 * ───────────────
 * id          {number}  — Unique integer. Increment from the last entry.
 * name        {string}  — Full name as you want it displayed.
 * image       {string}  — Path to photo in /public/assets/, e.g. "/assets/photo.jpeg" (optional, initials show without it)
 * message     {string}  — Personal quote / tagline shown on the card (can be empty "")
 * linkedin    {string}  — Full LinkedIn profile URL (optional)
 * instagram   {string}  — Full Instagram profile URL (optional)
 * github      {string}  — Full GitHub profile URL (optional)
 *
 * TEMPLATE (copy-paste and fill in):
 * ────────────────────────────────────
 * {
 *   id: 13,
 *   name: "Your Name",
 *   image: "/assets/yourname.jpeg",
 *   message: "Your personal quote here.",
 *   linkedin: "https://www.linkedin.com/in/your-profile/",
 *   instagram: "https://www.instagram.com/your_handle",
 *   github: "https://github.com/your-username",
 * },
 */

const CoreMemberData = [
  {
    id: 1,
    name: "Om Gupta",
    image: "/assets/OmGupta.jpg",
    message: "Always one question away from realizing we skipped step one.",
    linkedin: "https://www.linkedin.com/in/om-gupta-82767131b",
    instagram: "https://www.instagram.com/om_gupta_321/",
    github: "https://github.com/omgupta-JUS",
  },
  {
    id: 2,
    name: "Heril Mistry",
    image: "/assets/HerilMistry.jpg",
    message: "Kyu nhii ho rhii padhai?",
    linkedin: "https://www.linkedin.com/in/heril-mistry-78a789389/",
    instagram: "https://www.instagram.com/hmistry11",
    github: "https://github.com/HerilMistry",
  },
  {
    id: 3,
    name: "Piyush Singh Bhati",
    image: "/assets/PiyushBhati.png",
    message: "Padhna chahtey hi nahi hai!",
    linkedin: "https://www.linkedin.com/in/piyush-singh-bhati-5a074929a/",
    github: "https://github.com/Piyush2005-code",
  },
  {
    id: 4,
    name: "Shruti Shrikant Verma",
    image: "/assets/ShrutiShrikantVerma.jpg",
    message: "Learning without bias",
    linkedin: "https://www.linkedin.com/in/shruti31",
    github: "https://github.com/luaGeeko",
  },
  // Keep these four together, starting at position 4n + 1 (1, 5, 9, ...): their quotes read across one row.
  {
    id: 5,
    name: "Tanisha Ray",
    image: "/assets/TanishaRay.jpg",
    message: "Batch Size 256: OOM",
    linkedin: "https://www.linkedin.com/in/tanisharay2209/",
    instagram: "https://www.instagram.com/tanisha._22/",
    github: "https://github.com/coderTanisha22",
  },
  {
    id: 6,
    name: "Ishat Varshney",
    image: "/assets/IshatVarshney.jpg",
    message: "Batch Size 64: OOM",
    linkedin: "https://www.linkedin.com/in/ishatv/",
    github: "https://github.com/IshatV412",
  },
  {
    id: 7,
    name: "Yug Dalwadi",
    image: "/assets/YugDalwadi.jpg",
    message: "Batch Size 8: OOM",
    linkedin: "https://www.linkedin.com/in/yug-dalwadi/",
    instagram: "https://www.instagram.com/yugd.727/",
    github: "https://github.com/xyphoes0727",
  },
  {
    id: 8,
    name: "Siddhant Gahankari",
    image: "/assets/SiddhantGahankari.jpg",
    message: "Batch Size: Please.",
    linkedin: "https://www.linkedin.com/in/siddhantgahankari",
    github: "https://github.com/SiddhantGahankari",
  },
  {
    id: 9,
    name: "Cherry Aggarwal",
    image: "/assets/CherryAggarwal.jpg",
    message: "Move at your pace, but never stop pushing.",
    linkedin: "https://www.linkedin.com/in/cherry-aggarwal",
    instagram: "https://www.instagram.com/cherry_aggarwal_",
    github: "https://github.com/cherry-aggarwal",
  },
  {
    id: 10,
    name: "Jaineel Vora",
    image: "/assets/JaineelChetanVora.jpg",
    linkedin: "https://www.linkedin.com/in/jaineel-vora",
    instagram: "https://www.instagram.com/jaineelvora",
    github: "https://github.com/JaineelVora08",
  },
  {
    id: 11,
    name: "Akhil Dhyani",
    image: "/assets/AkhilDhyani.jpg",
    message: "Harness our lives",
    linkedin: "https://www.linkedin.com/in/akhil-dhyani-b39a37312",
    instagram: "https://www.instagram.com/akhil_cipher",
    github: "https://github.com/aphrodoe",
  },
  {
    id: 12,
    name: "Himkesh Tak",
    image: "/assets/HimkeshTak.jpg",
    message: "Start with nothing. Build an Empire. Leave a Legacy",
    linkedin: "https://www.linkedin.com/in/himkesh-tak/",
    github: "https://github.com/HimkeshTak",
  },
  {
    id: 13,
    name: "Ameya Hardikar",
    image: "/assets/AmeyaHardikar.jpg",
    message: "Thou shalt make machines in the likeness of the human mind",
    linkedin: "https://www.linkedin.com/in/ameya-hardikar-78773b245",
    instagram: "https://www.instagram.com/ameyahardy",
    github: "https://github.com/AmeyaHardy",
  },
  {
    id: 14,
    name: "Vichitr Arora",
    image: "/assets/VichitraArora.jpg",
    message: "just peacefully wasting time",
    linkedin: "https://www.linkedin.com/in/vichitr-arora-282018312/",
    instagram: "https://www.instagram.com/vichitrarora/",
    github: "https://github.com/vichitrarora",
  },
];

export default CoreMemberData;
