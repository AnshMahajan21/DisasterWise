
import AuthForm from "../../login/AuthForm";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function StudentRegisterPage() {
    const bgImage = PlaceHolderImages.find((img) => img.id === "login-background");

    return (
         <div className="relative flex min-h-screen flex-col items-center justify-center p-4">
             {bgImage && (
                <Image
                    src={bgImage.imageUrl}
                    alt={bgImage.description}
                    data-ai-hint={bgImage.imageHint}
                    quality={90}
                    fill
                    className="object-cover -z-10 opacity-20"
                />
             )}
             <div className="absolute inset-0 bg-background/50 -z-10" />
            <AuthForm formType="register" userType="student" />
        </div>
    )
}
