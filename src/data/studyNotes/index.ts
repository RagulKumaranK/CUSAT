import type { TopicStudyNote } from '../../types';
import { STUDY_NOTES_M01_M04 } from './m01_m04';
import { STUDY_NOTES_M05_M08 } from './m05_m08';
import { STUDY_NOTES_M09_M13 } from './m09_m13';

export const STUDY_NOTES: Record<string, TopicStudyNote> = {
  ...STUDY_NOTES_M01_M04,
  ...STUDY_NOTES_M05_M08,
  ...STUDY_NOTES_M09_M13,
};
