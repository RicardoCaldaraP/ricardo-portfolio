import { useWorld } from '@/world/WorldContext';
import { ProjectsRoom } from './ProjectsRoom';
import { ExperienceRoom } from './ExperienceRoom';
import { ExperimentsRoom } from './ExperimentsRoom';

/**
 * Mounts whichever room the URL currently references.
 */
export function Rooms() {
  const { openRoom } = useWorld();

  if (openRoom === 'projects') return <ProjectsRoom />;
  if (openRoom === 'experience') return <ExperienceRoom />;
  if (openRoom === 'experiments') return <ExperimentsRoom />;
  return null;
}
