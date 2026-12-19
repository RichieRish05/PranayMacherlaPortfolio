import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Pranay's details, in src/content/profile.yaml under the single key `pranay`.
 * Everything except the name is optional: leave a field out rather than guess it,
 * and the site simply won't show it.
 */
const profile = defineCollection({
  loader: file('src/content/profile.yaml'),
  schema: z.object({
    name: z.string(),
    /** One- or two-sentence bio shown under the name. */
    bio: z.string().optional(),
    stats: z
      .object({
        height: z.string().optional(),
        chest: z.string().optional(),
        waist: z.string().optional(),
        inseam: z.string().optional(),
        shoes: z.string().optional(),
        hair: z.string().optional(),
        eyes: z.string().optional(),
      })
      .default({}),
    agency: z.object({ name: z.string(), url: z.url().optional() }).optional(),
    email: z.email().optional(),
    instagram: z.string().optional(),
  }),
});

/**
 * The comp-card photo layout, in src/content/compcard.yaml under the key `main`.
 * Image paths are relative to that YAML file.
 */
const compcard = defineCollection({
  loader: file('src/content/compcard.yaml'),
  schema: ({ image }) => {
    const photo = z.object({
      src: image(),
      alt: z.string().min(1, 'Every photo needs alt text'),
      /** CSS object-position, for crops that would otherwise cut off the subject. */
      position: z.string().optional(),
    });
    return z.object({
      /** Top-left card, shown with the stats. */
      headshot: photo,
      /** Tall photo beside the card. */
      feature: photo,
      /**
       * Titled galleries below the top section (e.g. Digitals, Sample Projects).
       * Each row's length sets its column count on desktop.
       */
      sections: z
        .array(
          z.object({
            title: z.string(),
            rows: z.array(z.array(photo).min(1).max(5)).default([]),
          }),
        )
        .default([]),
    });
  },
});

export const collections = { profile, compcard };
