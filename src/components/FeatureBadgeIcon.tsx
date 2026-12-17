import { drawing } from '../lib/drawings';

export type FeatureBadgeIconProps = {
  iconClassName: string;
};

export function FeatureBadgeIcon({ iconClassName }: FeatureBadgeIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={iconClassName}>
      <use href={drawing("svg/4-5-out-of-5-stars.svg#i")} />
    </svg>
  );
}
