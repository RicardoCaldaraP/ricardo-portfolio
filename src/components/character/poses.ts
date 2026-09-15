export type CharacterState =
  | 'idle'
  | 'walking'
  | 'sitting'
  | 'pointing'
  | 'thinking';

export interface PoseAsset {
  url: string;
  /** Native aspect (width/height). */
  aspect: number;
}

const B = '/assets/character';

export const poses: Record<CharacterState, PoseAsset> = {
  idle:     { url: `${B}/character-idle.png`,     aspect: 320 / 260 },
  thinking: { url: `${B}/character-thinking.png`, aspect: 260 / 400 },
  walking:  { url: `${B}/character-walking.png`,  aspect: 400 / 600 },
  sitting:  { url: `${B}/character-sitting.png`,  aspect: 400 / 600 },
  pointing: { url: `${B}/character-pointing.png`, aspect: 400 / 600 },
};
