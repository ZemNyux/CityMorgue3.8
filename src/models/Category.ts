import { CategoryData } from '../types';

export class CategoryModel {
  public id: string;
  public name: { ru: string; en: string };
  public slug: string;
  public description: { ru: string; en: string };
  public iconName: string;

  constructor(data: CategoryData) {
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.description = data.description;
    this.iconName = data.iconName;
  }

  public matches(term: string): boolean {
    const cleanTerm = term.toLowerCase().trim();
    if (!cleanTerm) return true;
    return (
      this.name.ru.toLowerCase().includes(cleanTerm) ||
      this.name.en.toLowerCase().includes(cleanTerm) ||
      this.slug.toLowerCase().includes(cleanTerm)
    );
  }

  public getDisplayName(lang: 'ru' | 'en'): string {
    return this.name[lang];
  }
}
