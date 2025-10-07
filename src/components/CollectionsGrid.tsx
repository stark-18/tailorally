import CollectionCard from './CollectionCard';
import Link from 'next/link';

type Collection = {
  id: string;
  title: string;
  imageUrl: string;
  href: string;
};

const collections: Collection[] = [
  {
    id: 'winter1',
    title: 'WINTER COLLECTION',
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    href: '/collections/winter',
  },
  {
    id: 'western1',
    title: 'WESTERN WEAR',
    imageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    href: '/collections/western',
  },
  {
    id: 'ethnic1',
    title: 'ETHNIC WEAR',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    href: '/collections/ethnic',
  },
  {
    id: 'winter2',
    title: 'WINTER COLLECTION',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    href: '/collections/winter-alt',
  },
];

const CollectionsGrid = () => {
  return (
    <div id="collections">
      <div className="grid grid-cols-2 gap-4">
        {collections.map((collection) => (
          <CollectionCard
            key={collection.id}
            title={collection.title}
            imageUrl={collection.imageUrl}
            href={collection.href}
          />
        ))}
      </div>
      <div className="mt-3 text-left">
        <Link href="/collections" className="ta-tab">See all</Link>
      </div>
    </div>
  );
};

export default CollectionsGrid;