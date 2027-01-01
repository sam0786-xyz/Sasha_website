import { BuildScene } from "./BuildScene";

/** A still of the home page building at one stage. Decorative: the page text says the same in words. */
export function StageStill({ stage }: { stage: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <div className={`still still--${stage}`}>
      <BuildScene viewBox="770 180 660 660" />
    </div>
  );
}
