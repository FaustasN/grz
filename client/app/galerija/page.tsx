'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Image as ImageIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Header from '../components/layout/Header';
import { SectionLabel } from '../components/ui/Stripes';
import { API_ENDPOINTS, API_BASE_URL } from '../components/utils/api';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/ui/ScrollToTop';
import PrivacyPolicy from '../components/forms/PrivacyPolicy';

interface Photo {
  id: number;
  caption: string | null;
  photo_url: string;
  photo_type: 'before' | 'after';
  created_at: string;
}

interface PhotoGroup {
  caption: string;
  before: Photo[];
  after: Photo[];
}

export default function GalleryPageClient() {

  const [photoGroups, setPhotoGroups] = useState<PhotoGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  useEffect(() => {
    fetchPhotos();
  }, []);

  useEffect(() => {
    if (photoGroups.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === photoGroups.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [photoGroups.length]);

  const fetchPhotos = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(API_ENDPOINTS.PHOTOS.GET_ALL);
      const data = await response.json();

      if (data.success) {
        const grouped: { [key: string]: PhotoGroup } = {};
        data.photos.forEach((photo: Photo) => {
          const key = photo.caption || 'Be antraštės';
          if (!grouped[key]) {
            grouped[key] = { caption: key, before: [], after: [] };
          }
          if (photo.photo_type === 'before') {
            grouped[key].before.push(photo);
          } else {
            grouped[key].after.push(photo);
          }
        });
        setPhotoGroups(Object.values(grouped));
      } else {
        setError('Nepavyko užkrauti nuotraukų');
      }
    } catch (err) {
      console.error('Error fetching photos:', err);
      setError('Klaida jungiantis prie serverio');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="overflow-x-clip bg-surface px-4 pb-20 pt-32 sm:pt-40">
        <div className="container mx-auto max-w-6xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-md transition-shadow duration-300 hover:shadow-lg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Atgal
          </Link>
          <div className="mb-10 sm:mb-14">
            <SectionLabel>Galerija</SectionLabel>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Darbų galerija
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
               Mūsų atliktų darbų nuotraukos - prieš ir po
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-2xl bg-red-50 px-6 py-4 text-red-700">
              <p className="font-semibold">{error}</p>
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-16 sm:py-24">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-ink/15 border-t-ink"></div>
              <p className="mt-6 text-gray-600 text-lg font-medium">Kraunamos nuotraukos...</p>
            </div>
          ) : photoGroups.length === 0 ? (
            <div className="text-center py-16 sm:py-24">
              <div className="mx-auto max-w-md rounded-3xl bg-white p-10 shadow-lg">
                <ImageIcon size={64} className="mx-auto text-gray-300 mb-6" />
                <p className="mb-2 font-display text-2xl font-semibold text-ink">Nuotraukų nėra</p>
                <p className="text-gray-500 text-sm">Nuotraukos bus rodomos čia</p>
              </div>
            </div>
          ) : (
            <div className="relative max-w-4xl mx-auto px-12 sm:px-14">
              {photoGroups.length > 0 && (
                <>
                  {photoGroups.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentIndex((prev) => (prev === 0 ? photoGroups.length - 1 : prev - 1))}
                        className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md transition-colors hover:bg-ink hover:text-white"
                        aria-label="Ankstesnis"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={() => setCurrentIndex((prev) => (prev === photoGroups.length - 1 ? 0 : prev + 1))}
                        className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md transition-colors hover:bg-ink hover:text-white"
                        aria-label="Kitas"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg">
                    {photoGroups.map((group, index) => {
                      const isActive = index === currentIndex;
                      const direction = index > currentIndex ? 1 : -1;
                      return (
                        <div
                          key={`${group.caption}-${index}`}
                          className={`w-full transition-all duration-700 ease-in-out ${
                            isActive
                              ? 'opacity-100 translate-x-0 z-10 pointer-events-auto relative'
                              : direction > 0
                              ? 'opacity-0 translate-x-full z-0 pointer-events-none absolute top-0 left-0 right-0'
                              : 'opacity-0 -translate-x-full z-0 pointer-events-none absolute top-0 left-0 right-0'
                          }`}
                        >
                          <div className="p-5 sm:p-8">
                            <h2 className="mb-5 text-left font-display text-2xl font-semibold text-ink sm:text-3xl">
                              {group.caption}
                            </h2>
                            <div className="grid grid-cols-2 gap-3 sm:gap-5">
                              <div className="space-y-3">
                                {group.before.length > 0 && (
                                  <>
                                    <h3 className="mb-3 text-sm font-semibold text-gray-600">Prieš</h3>
                                    <div className="space-y-3">
                                      {group.before.map((photo) => (
                                        <div
                                          key={photo.id}
                                          className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl bg-gray-100 transition-opacity hover:opacity-90"
                                          onClick={() => setSelectedPhoto(`${API_BASE_URL}${photo.photo_url}`)}
                                        >
                                          <img
                                            src={`${API_BASE_URL}${photo.photo_url}`}
                                            alt={group.caption ? `${group.caption} – prieš remontą` : 'Automobilis prieš remontą'}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect width="100" height="100" fill="%23ddd"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999"%3EKlaida%3C/text%3E%3C/svg%3E';
                                            }}
                                          />
                                        </div>
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>

                              <div className="space-y-3">
                                {group.after.length > 0 && (
                                  <>
                                    <h3 className="mb-3 text-sm font-semibold text-gray-600">Po</h3>
                                    <div className="space-y-3">
                                      {group.after.map((photo) => (
                                        <div
                                          key={photo.id}
                                          className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl bg-gray-100 transition-opacity hover:opacity-90"
                                          onClick={() => setSelectedPhoto(`${API_BASE_URL}${photo.photo_url}`)}
                                        >
                                          <img
                                            src={`${API_BASE_URL}${photo.photo_url}`}
                                            alt={group.caption ? `${group.caption} – po remonto` : 'Automobilis po remonto'}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                              (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect width="100" height="100" fill="%23ddd"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999"%3EKlaida%3C/text%3E%3C/svg%3E';
                                            }}
                                          />
                                        </div>
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {photoGroups.length > 1 && (
                    <div className="flex justify-center gap-1.5 mt-4">
                      {photoGroups.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentIndex(index)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex ? 'bg-ink w-6' : 'bg-ink/20 w-2'
                          }`}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
        <PrivacyPolicy />
      </main>
      <Footer />
      <ScrollToTop />

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Uždaryti"
          >
            <X size={24} />
          </button>
          <img
            src={selectedPhoto}
            alt="Padidinta darbo nuotrauka"
            className="max-w-full max-h-full object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
