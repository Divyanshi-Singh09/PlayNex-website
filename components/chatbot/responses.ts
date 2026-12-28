import type { ChatLink, QuickActionId, QuickActionItem } from './types';

export const CHATBOT_BRAND = {
  name: 'PlayNex Assistant',
  tagline: 'Connect. Interact. Thrive.',
  status: 'Online',
} as const;

export const WELCOME_MESSAGE = `Hey there! 👋 Welcome to PlayNex!

I'm your PlayNex Assistant. I'm here to help you explore our world of interactive companions, discover our products, and answer your questions.

How can I help you today?`;

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'explore',
    label: 'Explore PlayNex',
    description: 'Our vision & interactive approach',
  },
  {
    id: 'products',
    label: 'Discover Our Products',
    description: 'Interactive AI-powered companions',
  },
  {
    id: 'partnerships',
    label: 'Business Partnerships',
    description: 'Collaborate with PlayNex',
  },
  {
    id: 'contact',
    label: 'Talk to Our Team',
    description: 'Reach us directly',
  },
];

export interface PredefinedReply {
  text: string;
  link?: ChatLink;
}

export const QUICK_ACTION_REPLIES: Record<QuickActionId, PredefinedReply> = {
  explore: {
    text: 'PlayNex brings together interactive technology and meaningful experiences. Our vision is to create connected companions that make interactions more engaging.',
    link: { label: 'Explore Experience', href: '/experience' },
  },
  products: {
    text: 'PlayNex is developing interactive AI-powered plush companions. Would you like to know more about their features?',
    link: { label: 'Discover Our Lineup', href: '/experience#directions' },
  },
  partnerships: {
    text: "We'd love to explore opportunities with you! I can help you connect with our team.",
    link: { label: 'Visit Contact Page', href: '/contact' },
  },
  contact: {
    text: "Absolutely! I'd be happy to help you connect with our team. Let's get a few details.",
    link: { label: 'Open Contact Form', href: '/contact' },
  },
};

/**
 * Phase 1 predefined response matcher.
 * Intentionally avoids fabricating specs, pricing, availability, or external AI claims.
 */
export function getPredefinedReply(rawInput: string): PredefinedReply {
  const input = rawInput.trim().toLowerCase();

  if (
    input.includes('partner') ||
    input.includes('business') ||
    input.includes('collab') ||
    input.includes('distributor') ||
    input.includes('wholesale')
  ) {
    return QUICK_ACTION_REPLIES.partnerships;
  }

  if (
    input.includes('contact') ||
    input.includes('team') ||
    input.includes('talk') ||
    input.includes('email') ||
    input.includes('support') ||
    input.includes('call')
  ) {
    return QUICK_ACTION_REPLIES.contact;
  }

  if (
    input.includes('product') ||
    input.includes('toy') ||
    input.includes('plush') ||
    input.includes('companion') ||
    input.includes('panda') ||
    input.includes('elephant') ||
    input.includes('capybara') ||
    input.includes('robot') ||
    input.includes('cat')
  ) {
    return QUICK_ACTION_REPLIES.products;
  }

  if (
    input.includes('feature') ||
    input.includes('tech') ||
    input.includes('voice') ||
    input.includes('language') ||
    input.includes('how it works')
  ) {
    return {
      text: 'PlayNex companions focus on voice-led interaction, expressive characters, device firmware, and connected experiences. You can walk through the full flow on our Technology page.',
      link: { label: 'About the Technology', href: '/technology' },
    };
  }

  if (
    input.includes('price') ||
    input.includes('cost') ||
    input.includes('buy') ||
    input.includes('order') ||
    input.includes('available') ||
    input.includes('stock') ||
    input.includes('shipping')
  ) {
    return {
      text: "I don't have confirmed pricing or availability details to share here. For the latest updates, please reach out directly to the PlayNex team.",
      link: { label: 'Ask Our Team', href: '/contact' },
    };
  }

  if (
    input.includes('safe') ||
    input.includes('privacy') ||
    input.includes('child') ||
    input.includes('trust')
  ) {
    return {
      text: 'PlayNex emphasizes thoughtful design, content filtering, and transparent communication about capabilities before any product launch.',
      link: { label: 'View Safety Principles', href: '/safety' },
    };
  }

  if (
    input.includes('explore') ||
    input.includes('about') ||
    input.includes('playnex') ||
    input.includes('vision') ||
    input.includes('story')
  ) {
    return QUICK_ACTION_REPLIES.explore;
  }

  if (/^(hi|hello|hey|namaste|hola|bonjour)\b/.test(input)) {
    return {
      text: 'Hello! Great to meet you. Pick one of the quick options below or let me know what you would like to explore about PlayNex.',
    };
  }

  return {
    text: "Thanks for your message! I'm currently running with guided PlayNex answers. You can choose one of the quick options below, or reach out to our team for anything specific.",
    link: { label: 'Contact Our Team', href: '/contact' },
  };
}

export function formatTimestamp(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
