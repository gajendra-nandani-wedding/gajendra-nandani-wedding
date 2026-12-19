/**
 * ============================================================
 * WEDDING LIVE STREAM BLOG CONFIGURATION
 * ============================================================
 * Edit ONLY this file to customize your wedding blog, events,
 * blog posts, passcode, and YouTube Live link.
 */

window.WEDDING_CONFIG = {
  // 1. COUPLE & SITE DETAILS
  coupleNames: "Gajendra & Nandani",
  tagline: "Join us live from anywhere in the world as we begin our forever",
  weddingDateISO: "2027-03-03T10:30:00+05:30", // ISO format with timezone offset (e.g. +05:30 for IST, -05:00 for EST)
  locationText: "3 March 2027 • Darbhanga, Bihar, India • Streaming Worldwide",

  // 2. GUEST ACCESS PASSCODE (Optional Privacy Gate)
  // Set enabled: true so only guests with your invite code can view the blog & stream.
  // Set enabled: false to make the blog open to anyone with the link.
  accessGate: {
    enabled: true,
    passcode: "NGLOVE2027", // Case-insensitive; change this before sharing your site!
    hint: "Check your wedding invitation for the access code.",
  },

  // 3. LIVE STREAM SETTINGS
  // Paste either a full YouTube URL (youtube.com/live/..., youtube.com/watch?v=..., youtu.be/...)
  // OR just the 11-character YouTube Video ID.
  // Tip: Set your YouTube Live broadcast privacy to "Unlisted" and enable "Allow embedding".
  stream: {
    // Status options: "upcoming" | "live" | "replay"
    status: "live",
    statusMessage: "Streaming live in HD — tap the video to unmute or go fullscreen.",
    showLiveChat: false, // Set true to show YouTube Live Chat beside the video (requires hosting on a real domain, not file://)
    channels: [
      {
        id: "main",
        label: "Main Ceremony Stream",
        // Replace this sample ID with your Unlisted YouTube Live URL or Video ID:
        youtubeUrlOrId: "jfKfPfyJRdk",
        description: "Primary camera feed with direct venue audio.",
      },
      {
        id: "backup",
        label: "Backup Stream",
        // Optional second stream in case you need to restart during the event:
        youtubeUrlOrId: "",
        description: "Use this feed only if the main stream pauses.",
      },
    ],
  },

  // 4. EVENT SCHEDULE (Automatically converts to each viewer's local time zone!)
  events: [
    {
      title: "Welcome & Haldi",
      startISO: "2027-03-02T11:00:00+05:30",
      durationMinutes: 120,
      description: "Turmeric blessings, music, and joyful morning celebrations with family.",
      streamed: false,
    },
    {
      title: "Sangeet Night",
      startISO: "2027-03-02T19:00:00+05:30",
      durationMinutes: 180,
      description: "An evening of dances, performances, and music — streamed live!",
      streamed: true,
    },
    {
      title: "Wedding Ceremony (Pheras)",
      startISO: "2027-03-03T10:30:00+05:30",
      durationMinutes: 150,
      description: "Baraat arrival, Varmala, and sacred wedding vows broadcast worldwide.",
      streamed: true,
    },
    {
      title: "Evening Reception",
      startISO: "2027-03-03T19:30:00+05:30",
      durationMinutes: 180,
      description: "Toasts, speeches, cake cutting, and celebration with friends and family.",
      streamed: true,
    },
  ],

  // 5. BLOG POSTS & CEREMONY GUIDE
  blogPosts: [
    {
      id: "how-to-watch",
      category: "Viewer Guide",
      date: "February 28, 2027",
      title: "How to Watch Our Wedding Live From Anywhere",
      excerpt: "Quick tips for getting the sharpest video, best audio, and casting to your living room TV.",
      content: [
        "We are so grateful you are celebrating with us from across the miles! All ceremony times on this page automatically adjust to your local time zone.",
        "For the best experience, open this page 10 minutes before the ceremony starts. Tap the fullscreen button on the player, or use AirPlay / Chromecast from your phone to watch on your TV.",
        "If the video ever freezes for more than a minute, refresh the page or tap the 'Backup Stream' tab right above the player."
      ],
    },
    {
      id: "our-story",
      category: "Our Story",
      date: "February 20, 2027",
      title: "From First Coffee to Forever",
      excerpt: "How a chance conversation turned into our favorite adventure across three cities.",
      content: [
        "What began as a rainy afternoon coffee quickly turned into hours of conversation, shared playlists, and countless weekend trips.",
        "Whether you are seated with us in person or raising a glass from another continent, having you witness this moment means everything to us.",
        "Don't forget to leave a note in the Guestbook below — we will read every single blessing after the ceremony!"
      ],
    },
    {
      id: "ceremony-rituals",
      category: "Ceremony Guide",
      date: "February 15, 2027",
      title: "What's Happening During the Ceremony?",
      excerpt: "A quick guide to the rituals you will see on the live telecast so everyone can follow along.",
      content: [
        "Baraat & Milni: The celebratory procession of the groom's family, greeted warmly by the bride's family with garlands and sweets.",
        "Varmala (Jaimala): The bride and groom exchange floral garlands as a joyful symbol of accepting one another.",
        "Saptapadi (Seven Steps): Seven sacred promises of love, friendship, strength, and lifelong partnership taken together around the ceremonial fire."
      ],
    },
  ],

  // 6. PHOTO GALLERY (Replace URLs with your own local images in ./photos/ or hosted URLs)
  photos: [
    {
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      caption: "Engagement afternoon",
    },
    {
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      caption: "Celebration moments",
    },
    {
      url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
      caption: "Counting down the days",
    },
    {
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
      caption: "Ready for forever",
    },
  ],

  // 7. DEFAULT GUESTBOOK WISHES
  // Note: Static sites save new wishes in each visitor's browser unless connected
  // to a free backend (see README.md for easy Google Form / Formspree setup).
  initialWishes: [
    {
      name: "Rohan & Ananya (London)",
      message: "Wishing you both a lifetime of love, laughter, and endless adventures! Watching live with chai in hand.",
      time: "Today",
    },
    {
      name: "David & Sarah (New York)",
      message: "So happy we can tune in from across the ocean. Congratulations to the two of you!",
      time: "Today",
    },
  ],
};
