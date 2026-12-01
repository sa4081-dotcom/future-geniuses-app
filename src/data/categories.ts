import { CategoryData } from '../types/quiz';
import { categoriesPart1 } from './questionsPart1';
import { categoriesPart2 } from './questionsPart2';
import { categoriesPart3 } from './questionsPart3';
import { categoriesPart4 } from './questionsPart4';

export const ALL_CATEGORIES: CategoryData[] = [
  ...categoriesPart1,
  ...categoriesPart2,
  ...categoriesPart3,
  ...categoriesPart4,
];
