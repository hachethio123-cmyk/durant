import LessonExperienceClient from "@/components/LessonExperienceClient";

export default async function WatchLessonPage({
  params,
}: {
  params: Promise<{
    slug: string;
    subjectKey: string;
    lessonId: string;
  }>;
}) {
  const { slug, subjectKey, lessonId } = await params;

  return (
    <LessonExperienceClient
      lessonId={lessonId}
      gradeSlug={slug}
      subjectKey={subjectKey}
      mode="watch"
    />
  );
}
