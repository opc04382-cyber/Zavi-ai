export type FeatureListItemProps = {
  itemClassName: string;
  labelText: string;
};

export function FeatureListItem({ itemClassName, labelText }: FeatureListItemProps) {
  return (
    <li className={itemClassName} style={{ opacity: "1", transform: "none" }}>
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 bg-[rgb(34_211_238/var(--tw-bg-opacity,1))] rounded-[9999px] size-[0.375rem] focus-visible:rounded-md" />
      <span className="text-gray-300 text-[14px] font-light leading-relaxed text-[rgb(209_213_219/var(--tw-text-opacity,1))] min-[768px]:text-[15px]">
        {labelText}
      </span>
    </li>
  );
}
