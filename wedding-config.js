// Edit this file to customize the whole wedding website.
// Keep the quotation marks around text values.

window.WEDDING_CONFIG = {
  couple: {
    person1: "JOHN MICHAEL",
    person2: "RICA",
    person1Full: "John Michael T. Alarcon",
    person2Full: "Rica B. Santos"
  },

  event: {
    dateISO: "2026-11-13T15:00:00+08:00", // PLACEHOLDER date/time; change later
    dateDisplay: "November 13, 2026",
    timeDisplay: "2:30 to 4:00 of the afternoon",
    ceremonyVenue: "Local Ng sta.Barbara",
    ceremonyAddress: "[CEREMONY FULL ADDRESS]",
    ceremonyMapsUrl: "#",
    receptionVenue: "[RECEPTION VENUE]",
    receptionAddress: "[RECEPTION FULL ADDRESS]",
    receptionMapsUrl: "#",
    mapsUrl: "#",
    rsvpDeadline: "October 20, 2026"
  },

  invitation: {
    openingLine: "Together with our families",
    headline: "We invite you to celebrate our wedding",
    intro:
      "It would mean so much to us to celebrate this special day surrounded by the people we love."
  },

  story: {
    heading: "Our Story",
    body:
      "<b><i>We started as friends from afar during the pandemic, doing everything we could just to see each other. Somewhere between the distance, late-night talks, and all the little efforts, friendship slowly turned into love. You became my biggest support, and I became your protector. Through every up and down, every mile, and every challenge, we kept choosing each other — and now, from LDR friends to forever, it’s still you and me.</i></b>"
  },

  attire: {
    heading: "Dress Code",
    primary: "[FORMAL / SEMI-FORMAL / GARDEN FORMAL / ETC.]",
    notes:
      "[ We kindly request guests to wear neutral, earthy, or pastel tones.]",
    avoid:
      "[Optional: colors/styles to avoid, e.g. white, ivory, or the entourage colors.]"
  },

  entourage: [
    { role: "Parents of the Groom", names: "Lorna Alarcon & Denies Alarcon" },
    { role: "Parents of the Bride", names: "Salavasion Santos & the Late Reynaldo Santos Escorted by Raymond Santos" },

    
    { role: "Best Man", names: "Deneis Alarcon Jr." },
    { role: "Maid of Honor", names: "Sherlyn Santos" },
    { role: "Principal Sponsors", names: "[ADD NAMES]" },
    { role: "Secondary Sponsors", names: "[ADD NAMES]" }
  ],

  reminders: [
    "Reminder 1 — Please arrive 30 minutes before the ceremony.",
    "Reminder 2 — Kindly keep phones on silent during the ceremony.",
    "Reminder 3 — Adults-only reception / children welcome / other note."
  ],

  gifts: {
    heading: "Gifts",
    body:
      "We are just so excited to celebrate with you! Please know that your presence is truly enough. If you’d still like to bless us with a gift, it will be received with love and endless gratitude, but please don't feel any pressure at all!"
  },

  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbzmGDAKUMJ6yYk7AbgLmE4W7KKkqsHIL80whMYJjw34stpOhCPa0XdDoXzfBCkbi27O4g/exec",
    maxSeats: 4,
    successMessage:
      "Thank you! Your RSVP has been received. We can’t wait to celebrate with you.",
    declineMessage:
      "Thank you for letting us know. We’ll miss celebrating with you, but we truly appreciate your response."
  },

  social: {
    hashtag: "[#HighsLowsAndForever]"
  }
};
