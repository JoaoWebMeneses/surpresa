/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Counter from './components/Counter';
import GalleryAdoro from './components/GalleryAdoro';
import GalleryMomentos from './components/GalleryMomentos';
import StarsSection from './components/StarsSection';
import MessageSection from './components/MessageSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000000] selection:bg-brand-pink/30 selection:text-brand-lightpink overflow-x-hidden">
      {/* SECTION 1 - Real-Time Count Counter */}
      <Counter />

      {/* SECTION 2 - Gallery of Adored Person */}
      <GalleryAdoro />

      {/* SECTION 3 - Gallery of Shared Moments */}
      <GalleryMomentos />

      {/* SECTION 4 - Aligning Stars Map */}
      <StarsSection />

      {/* SECTION 5 - Sealed Love Letter Message */}
      <MessageSection />

      {/* FOOTER - Pulsing Heart & Subtitle */}
      <Footer />
    </div>
  );
}

