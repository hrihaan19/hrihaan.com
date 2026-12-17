import Image from "next/image";

export default function Portrait({ alt = "", large }: { alt?: string; large?: boolean }) {
  return (
    <span className={large ? "portrait portrait-lg" : "portrait"}>
      <Image src="/hrihaan.png" alt={alt} fill sizes={large ? "212px" : "140px"} loading="eager" />
    </span>
  );
}
