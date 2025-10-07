import Image from 'next/image';
import Link from 'next/link';

type CollectionCardProps = {
  title: string;
  imageUrl: string;
  href: string;
};

const CollectionCard = ({ title, imageUrl, href }: CollectionCardProps) => {
  return (
    <Link href={href}>
      <div className="bg-white rounded-lg overflow-hidden shadow-md border border-gray-200 transition-all duration-300 hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 cursor-pointer group">
        <div className="relative h-40 w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            style={{ objectFit: 'cover' }}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-2">
          <h3 className="text-sm font-medium text-center uppercase">{title}</h3>
        </div>
      </div>
    </Link>
  );
};

export default CollectionCard;