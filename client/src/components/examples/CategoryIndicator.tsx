import CategoryIndicator from '../CategoryIndicator';

export default function CategoryIndicatorExample() {
  return (
    <div className="flex gap-2 p-4">
      <CategoryIndicator category="low" score={45} />
      <CategoryIndicator category="medium" score={65} />
      <CategoryIndicator category="high" score={88} />
    </div>
  );
}
