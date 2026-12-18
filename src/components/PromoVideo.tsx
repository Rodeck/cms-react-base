"use client";

interface PromoVideoProps {
  videoId: string;
  title: string;
}

export default function PromoVideo({ videoId, title }: PromoVideoProps) {
  return (
    <iframe
      src={`https://www.youtube.com/embed/${videoId}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="w-full h-full"
    />
  );
}
