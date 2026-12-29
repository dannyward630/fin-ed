import type { Metadata } from 'next';
import { SampleLessonView } from '@/components/app/sample-lesson-view';

export const metadata: Metadata = {
  title: 'Practice lesson | FinEd Saathi',
  description: 'Try a fictional, interactive financial literacy lesson without provider accounts.',
};

export default function LessonPage() {
  return <SampleLessonView />;
}
