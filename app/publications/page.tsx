'use client';

import PublicationsList from '../components/PublicationsList';

export default function PublicationsPage() {
  return (
    <div className="w-full py-6 sm:py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <PublicationsList showTitle={true} />
      </div>
    </div>
  );
}
