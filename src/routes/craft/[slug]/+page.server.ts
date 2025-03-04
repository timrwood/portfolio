import { error } from '@sveltejs/kit';
import crafts from '../craft';

export function load({ params }) {
  const craft = crafts.find((craft) => craft.slug === params.slug);

  if (!craft) error(404);

  return { craft };
}
