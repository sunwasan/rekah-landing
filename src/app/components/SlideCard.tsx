import Image from "next/image";

interface SlideCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

export default function SlideCard({ imageSrc, title, description }: SlideCardProps) {
  return (
    <div className="min-w-[300px] md:min-w-[400px] h-full bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative w-full h-96 bg-white">
        {imageSrc ? (
            <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-contain object-center p-2"
            />
        ) : (
             <div className="flex items-center justify-center w-full h-full text-gray-300 bg-gray-50">
                <span className="text-sm">Image Placeholder</span>
             </div>
        )}
       
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed text-sm md:text-base flex-grow">
          {description}
        </p>
      </div>
    </div>
  );
}
