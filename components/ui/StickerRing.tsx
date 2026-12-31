import { Icon } from "./Icon";

type StickerRingProps = {
  id: string;
  text: string;
  tone?: "purple" | "yellow";
};

/** Komponen "Sticker/Ring": teks melingkar yang berputar + bintang di tengah. */
export function StickerRing({ id, text, tone = "purple" }: StickerRingProps) {
  return (
    <div className={`sticker-ring${tone === "yellow" ? " sticker-ring--yellow" : ""}`}>
      <svg className="ring" viewBox="0 0 144 144">
        <defs>
          <path id={id} d="M72,72 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength={334}>
            {text}
          </textPath>
        </text>
      </svg>
      <Icon name="star" viewBox="0 0 24 24" className="star" />
    </div>
  );
}
