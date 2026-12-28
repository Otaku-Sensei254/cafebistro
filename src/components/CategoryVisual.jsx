import { getCategoryVisual } from '../utils/categoryVisuals';

export function CategoryIcon({ category, size = 34, strokeWidth = 1.6, className = '' }) {
  const visual = getCategoryVisual(category);
  const Icon = visual.icon;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} style={{ color: visual.accent }} />;
}

export default CategoryIcon;
