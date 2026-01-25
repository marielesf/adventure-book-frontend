import type { BookDetail } from "../types/types";

export function validateBook(book: BookDetail): true {
  const sections = book.sections;
  if (!sections) {
    throw new Error('Book must have at least one section');
  }
  const sectionIds = new Set(sections.map((s) => String(s.id)));
  const gotoIds = book.sections
    .flatMap((section) => section.options ?? [])
    .map((option) => String(option.gotoId));

  const beginSections = sections.filter((s) => s.type === 'BEGIN');
  if (beginSections.length !== 1) {
    throw new Error('Book must have exactly one BEGIN section');
  }

  const endSections = sections.filter((s) => s.type === 'END');
  if (endSections.length === 0) {
    throw new Error('Book must have at least one END section');
  }

  for (const section of sections) {
    if (section.type !== 'END') {
      if (!section.options || section.options.length === 0) {
        const idExists = gotoIds.find(
          (id: string) => id === String(section.id),
        );
        if (idExists) {
          throw new Error(
            `Section ${section.id} is not END and has no options`,
          );
        } else {
          continue;
        }
      }

      for (const option of section.options) {
        if (!sectionIds.has(String(option.gotoId))) {
          throw new Error(
            `Invalid gotoId ${option.gotoId} in section ${section.id}`,
          );
        }
      }
    }
  }
  return true;
}