/**
 * Data-driven mentor testimonial configuration for the PlayNex Perspectives section.
 *
 * Guidelines:
 * - Only set `isPreviewSlot: false` and add real mentor names/quotes after written permission is obtained.
 * - Provide an HTTPS MP4 `videoUrl` to enable live playback inside the video modal.
 * - When Shopify Metaobjects publish approved mentor stories (`consent_approved: true` & `show_on_site: true`),
 *   those live stories automatically take precedence over these preview slots.
 */

export type TestimonialCategory =
  | 'Child Development'
  | 'Play & Learning'
  | 'AI & Safety'
  | 'Industry Advisors';

export interface TestimonialItem {
  id: string;
  category: TestimonialCategory;
  featured?: boolean;
  badge: string;
  headline: string;
  quote: string;
  summary: string;
  name: string;
  role: string;
  organization: string;
  avatar: string | null;
  initials: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoUrl: string | null;
  videoMimeType?: string;
  duration?: string;
  /** True for preview/placeholder slots awaiting approved real mentor recordings. */
  isPreviewSlot?: boolean;
}

export const TESTIMONIAL_CATEGORIES: readonly TestimonialCategory[] = [
  'Child Development',
  'Play & Learning',
  'AI & Safety',
  'Industry Advisors',
] as const;

export const TESTIMONIAL_SECTION_COPY = {
  eyebrow: 'MENTOR VOICES. REAL PERSPECTIVES.',
  headingLead: 'Guided by Mentors,',
  headingHighlight: 'Built with Purpose.',
  description:
    'Hear how child-development mentors, play advisors, safety guides, and industry leaders view the PlayNex approach to meaningful play, voice-led curiosity, and human-centered companions.',
  trustStatement: 'Independent mentor perspectives. Authentic conversations. Shared with permission.',
} as const;

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'slot-mentor-development',
    category: 'Child Development',
    featured: true,
    badge: 'FEATURED MENTOR',
    headline: 'Voice-led play that invites curiosity without a screen',
    quote:
      'Technology becomes meaningful when it encourages curiosity, creativity, and genuine human interaction.',
    summary:
      'Reserved for our upcoming video conversation with a child-development mentor on thoughtful, responsive companion design.',
    name: 'Mentor Name',
    role: 'Child Development Mentor',
    organization: 'PlayNex Advisory Circle (Preview)',
    avatar: null,
    initials: 'CD',
    thumbnail: '/images/catalog/pnt6-ai-cat.jpg',
    thumbnailAlt: 'PlayNex AI pet companion preview thumbnail for the featured mentor review',
    videoUrl: null,
    duration: 'Mentor video coming soon',
    isPreviewSlot: true,
  },
  {
    id: 'slot-mentor-learning',
    category: 'Play & Learning',
    badge: 'LEARNING MENTOR',
    headline: 'Making room for storytelling and spoken confidence',
    quote:
      'Playful voice prompts can spark questions and turn everyday moments into thoughtful, open-ended exploration.',
    summary:
      'Mentor guidance on designing interactive storytelling and conversational play across ages.',
    name: 'Mentor Name',
    role: 'Play & Learning Advisor',
    organization: 'Advisory Mentor Cohort (Preview)',
    avatar: null,
    initials: 'PL',
    thumbnail: '/images/catalog/pnt5-ai-storyteller.jpg',
    thumbnailAlt: 'PlayNex AI storytelling companion thumbnail for play and learning mentor review',
    videoUrl: null,
    duration: 'Mentor video coming soon',
    isPreviewSlot: true,
  },
  {
    id: 'slot-mentor-safety',
    category: 'AI & Safety',
    badge: 'AI & SAFETY MENTOR',
    headline: 'Responsible guardrails built around family trust',
    quote:
      'Thoughtful content safety and calm interaction patterns matter just as much as the technology inside.',
    summary:
      'Mentor perspective on child-appropriate responses, privacy-first design, and screen-free comfort.',
    name: 'Mentor Name',
    role: 'Responsible AI Mentor',
    organization: 'Safety Advisory Group (Preview)',
    avatar: null,
    initials: 'AS',
    thumbnail: '/images/catalog/pnt2-breathing-capybara.jpg',
    thumbnailAlt: 'PlayNex breathing capybara companion thumbnail for AI and safety mentor review',
    videoUrl: null,
    duration: 'Mentor video coming soon',
    isPreviewSlot: true,
  },
  {
    id: 'slot-mentor-industry',
    category: 'Industry Advisors',
    badge: 'INDUSTRY MENTOR',
    headline: 'Shaping the next generation of interactive companions',
    quote:
      'The strongest products pair approachable hardware with warmth, simplicity, and clear human purpose.',
    summary:
      'Strategic reflections from founders and product mentors guiding PlayNex from prototype to home.',
    name: 'Mentor Name',
    role: 'Product & Innovation Mentor',
    organization: 'PlayNex Mentor Network (Preview)',
    avatar: null,
    initials: 'IA',
    thumbnail: '/images/catalog/pnt1-1-peekaboo-panda.jpg',
    thumbnailAlt: 'PlayNex interactive Peek-a-Boo Panda thumbnail for industry advisor review',
    videoUrl: null,
    duration: 'Mentor video coming soon',
    isPreviewSlot: true,
  },
];
