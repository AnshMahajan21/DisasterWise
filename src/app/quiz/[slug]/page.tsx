import QuizClient from "./QuizClient";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { modules } from "@/lib/data";

type Props = {
  params: { slug: string };
};

// Since quizzes are now dynamic, we should generate pages on demand
// instead of at build time. This function is removed to switch to dynamic rendering.
// export async function generateStaticParams() {
//   return modules.map((module) => ({
//     slug: module.slug,
//   }));
// }

export async function generateMetadata({ params }: Props) {
  const module = modules.find((m) => m.slug === params.slug);
  return {
    title: `${module?.title || "Quiz"} | Disaster wise`,
  };
}

export default function QuizPage({ params }: Props) {
  const bgImage = PlaceHolderImages.find((img) => img.id === "quiz-background");

  return (
    <div className="relative min-h-screen py-8 md:py-12">
      {bgImage && (
         <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            data-ai-hint={bgImage.imageHint}
            quality={80}
            fill
            className="object-cover -z-10 opacity-10"
          />
      )}
      <div className="container mx-auto px-4">
        <QuizClient slug={params.slug} />
      </div>
    </div>
  );
}
