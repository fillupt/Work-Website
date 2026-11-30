'use client';

import PublicationsList from '../components/PublicationsList';

export default function PublicationsPage() {
  return (
    <div className="w-full py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PublicationsList showTitle={true} />
      </div>
    </div>
  );
}
