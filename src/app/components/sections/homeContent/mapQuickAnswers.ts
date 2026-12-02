import { ContentItem } from '@/app/interfaces/dataInterface';
import { FaqAccordionItem } from '@/app/components/staticContent/mapSectionsToFaqItems';

export function mapQuickAnswersToFaq(
  content: ContentItem[]
): FaqAccordionItem[] {
  const items: FaqAccordionItem[] = [];
  let pendingTitle: string | null = null;

  for (const item of content) {
    if (item.type === 'heading') {
      pendingTitle = item.text;
      continue;
    }
    if (item.type === 'paragraph' && pendingTitle) {
      items.push({ title: pendingTitle, text: item.text });
      pendingTitle = null;
    }
  }

  return items;
}

export function isQuickAnswersHeading(heading: string): boolean {
  const value = heading.toLowerCase();
  return value.includes('quick answers') || value.includes('réponses rapides');
}
