import Image from "next/image";
import puplarBackground from "@/images/projects/puplar-mobile/puplar-bg-image.webp";
import puplarPhone from "@/images/projects/puplar-mobile/puplar-mobile-1.webp";

export function PuplarMobileComposition({
  priority = false,
  backgroundSizes = "(max-width: 900px) 100vw, 50vw",
  phoneSizes = "(max-width: 900px) 58vw, 28vw",
}: {
  priority?: boolean;
  backgroundSizes?: string;
  phoneSizes?: string;
}) {
  return (
    <div className="puplar-mobile-composition">
      <Image
        className="puplar-mobile-composition__background"
        src={puplarBackground}
        alt=""
        fill
        priority={priority}
        sizes={backgroundSizes}
      />
      <Image
        className="puplar-mobile-composition__phone"
        src={puplarPhone}
        alt="Puplar mobile app showing balances, crypto actions, and a portfolio"
        priority={priority}
        sizes={phoneSizes}
      />
    </div>
  );
}
