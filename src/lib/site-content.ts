export const siteContent = {
  businessName: "A1 Mitigation",
  description:
    "A1 Mitigation delivers fast, thorough water extraction, structural drying, mold remediation, fire and smoke damage, and restoration support across Metro Atlanta.",
  serviceArea: "Metro Atlanta",
  phoneDisplay: "470-772-0717",
  phoneHref: "tel:4707720717",
  domain: "A1MITIGATION.COM",
  primaryCta: "Call Now for 24/7 Emergency Mitigation",
  hero: {
    eyebrow: "24/7 Emergency Response",
    title: "Water, Fire & Mold Mitigation When Damage Cannot Wait",
    subtitle:
      "Fast extraction, structural drying, and restoration support across Metro Atlanta.",
    tagline: "Responding fast. Drying thorough. Restoring peace of mind.",
    videoSrc: "/media/a1-hero.mp4",
    posterSrc: "/media/a1-hero-poster.jpg",
  },
  trustBadges: [
    "Veteran Black Female Owned",
    "IICRC Certified",
    "20+ Years Military Service",
    "Restoration Crew Leadership",
  ],
  proofLine: "Certified. Veteran-led. Metro Atlanta. 24/7.",
  insuranceSupport:
    "We document damage and can coordinate with your insurance claim.",
  serviceAreas: [
    "Atlanta",
    "Decatur",
    "Marietta",
    "Sandy Springs",
    "College Park",
    "East Point",
    "Smyrna",
    "Brookhaven",
  ],
  proofPoints: [
    {
      label: "Certified Mitigation",
      value: "IICRC",
      description: "Restoration standards and field-ready documentation.",
    },
    {
      label: "Emergency Availability",
      value: "24/7",
      description: "Urgent response for water, fire, smoke, and mold damage.",
    },
    {
      label: "Insurance Support",
      value: "Claim Docs",
      description: "Photos, moisture notes, and mitigation records for claims.",
    },
  ],
  emergencyServices: [
    "24/7 Emergency Response",
    "Water Damage",
    "Fire & Smoke Damage",
    "Complete Restoration",
  ],
  services: [
    {
      title: "Water Extraction",
      description:
        "Rapid standing-water removal to reduce damage and start the drying process immediately.",
    },
    {
      title: "Structural Drying",
      description:
        "Targeted drying for walls, floors, framing, and moisture-prone building materials.",
    },
    {
      title: "Mold Remediation",
      description:
        "Containment-minded remediation support for moisture issues that can become health and property risks.",
    },
    {
      title: "Fire & Smoke Damage",
      description:
        "Cleanup and restoration support after smoke, soot, odor, and fire-related property damage.",
    },
    {
      title: "Odor Removal",
      description:
        "Treatment for persistent odors after water, fire, smoke, or microbial damage.",
    },
    {
      title: "Content Cleaning",
      description:
        "Careful cleaning support for belongings affected by water, smoke, mold, or restoration work.",
    },
    {
      title: "Reconstruction",
      description:
        "Repair coordination and restoration work to help return damaged spaces to normal.",
    },
    {
      title: "Pack Out",
      description:
        "Organized removal and protection of contents before mitigation or reconstruction begins.",
    },
  ],
  process: [
    {
      title: "Call",
      description:
        "Reach a mitigation team prepared for urgent water, fire, smoke, or mold damage.",
    },
    {
      title: "Inspect",
      description:
        "Identify affected areas, moisture concerns, and the right response plan for the property.",
    },
    {
      title: "Extract & Dry",
      description:
        "Remove water, place drying equipment, and monitor conditions to prevent secondary damage.",
    },
    {
      title: "Restore",
      description:
        "Clean, rebuild, and coordinate the next steps until the space is ready to use again.",
    },
  ],
  mission:
    "At A1, our mission is to deliver fast, thorough water extraction and drying services 24/7, using proven technology to prevent secondary damage and get your family or business back to normal fast.",
  ownerStory:
    "After serving my country in the military for over 20 years, at peace and at war, I moved into mitigation because I saw another way to serve. I worked as a lead crew chief for top-rated businesses in the industry for nearly 10 years, then started building my own mitigation company one client at a time.",
  ownerPromise:
    "My background shaped a commitment to detail, hard work, and quality service. Whether the damage is water or fire, claim or no claim, A1 Mitigation is built to deliver outstanding results every time.",
} as const;

export type SiteContent = typeof siteContent;
export type Service = (typeof siteContent.services)[number];
export type ProcessStep = (typeof siteContent.process)[number];
