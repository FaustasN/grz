'use client';
import { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';

interface PrivacySection {
  title: string;
  items: string[];
}

export default function PrivacyPolicy() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false); 
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const accepted = localStorage.getItem('privacyPolicyAccepted');
      setTimeout(() => {
        setIsVisible(accepted !== 'true');
        setIsMounted(true);
      }, 0);
    }
  }, []);

  const handleAccept = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('privacyPolicyAccepted', 'true');
      setIsVisible(false);
    }
  };

  if (!isMounted || !isVisible) return null;

  const privacySections: PrivacySection[] = [
    {
      title: '1. Duomenų valdytojas',
      items: [
        'El. paštas: autovaldika@gmail.com',
        'Telefonas: +370 618 81791',
        'Adresas: Jaunystės g. 11A, LT-02236 Vilnius'
      ]
    },
    {
      title: '2. Renkami duomenys',
      items: [
        'Vardas ir pavardė',
        'Telefono numeris',
        'El. pašto adresas',
        'Rezervacijos data ir laikas',
        'Paslaugos tipas'
      ]
    },
    {
      title: '3. Duomenų naudojimo paskirtis',
      items: [
        'Rezervacijų sukūrimas ir valdymas',
        'Susisiekimas dėl rezervacijų',
        'Paslaugų teikimas',
        'El. laiškų siuntimas administratoriams'
      ]
    },
    {
      title: '4. Duomenų saugojimas',
      items: [
        'Rezervacijos automatiškai ištrinamos po paslaugos teikimo',
        'Senos rezervacijos automatiškai ištrinamos, kai data praeina'
      ]
    },
    {
      title: '5. Duomenų perdavimas',
      items: [
        'Duomenys neperkeliami trečiosioms šalims',
        'Naudojame Gmail paslaugas tik el. laiškų siuntimui'
      ]
    }
  ];

  return (
    <div
      className={`fixed z-[60] inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-full rounded-3xl bg-white p-4 sm:p-5 shadow-xl ring-1 ring-ink/10 ${
        isExpanded ? 'sm:max-w-xl' : 'sm:max-w-md'
      }`}
    >
      {!isExpanded ? (
        <>
          <h2 className="font-display text-lg font-semibold text-ink">Privatumo politika</h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            Šioje svetainėje naudojame slapukus ir renkame asmeninius duomenis. Naudodamiesi mūsų svetaine, sutinkate su privatumo politika.
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setIsExpanded(true)}>
              Daugiau
              <ChevronDown size={16} />
            </Button>
            <Button className="flex-1" onClick={handleAccept}>
              Gerai
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-ink">Privatumo politika</h2>
            <button
              onClick={() => setIsExpanded(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-surface"
              aria-label="Uždaryti"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>
          <div className="custom-scrollbar mt-4 max-h-[50vh] overflow-y-auto rounded-2xl bg-surface p-4">
            {privacySections.map((section, index) => (
              <div key={index}>
                <h3 className="text-base font-semibold text-ink mt-4 first:mt-0 mb-2">
                  {section.title}
                </h3>
                <ul className="list-disc ml-6 space-y-1">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm leading-relaxed text-gray-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleAccept}>Perskaičiau ir susipažinau</Button>
          </div>
        </>
      )}
    </div>
  );
}
