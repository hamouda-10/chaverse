import { useEffect, useState } from 'react';
import { X, Clock, Users, Flame, Copy, Check, UtensilsCrossed } from 'lucide-react';
import type { ChineseOffer } from '../data/chaverseData';

interface OfferDetailModalProps {
  offer: ChineseOffer | null;
  onClose: () => void;
  onCopyCode: (code: string, offerTitle: string) => void;
}

export function OfferDetailModal({ offer, onClose, onCopyCode }: OfferDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [offer]);

  useEffect(() => {
    if (!offer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [offer, onClose]);

  if (!offer) return null;

  const handleCopyVoucher = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(offer.voucherCode).catch(() => {});
    }
    setCopied(true);
    onCopyCode(offer.voucherCode, offer.title);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#140b09]/78 backdrop-blur-xs p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={offer.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#f7efe6] text-[#2a1210] border border-[#2a1210]/15 grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[92vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close offer details"
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#f7efe6]/90 border border-[#2a1210]/15 flex items-center justify-center text-[#2a1210] hover:bg-[#2a1210] hover:text-[#f7f2e9] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Culinary Photography */}
        <div className="relative bg-[#e8d5c2] min-h-[260px] md:min-h-[480px]">
          <img
            src={offer.imageUrl}
            alt={offer.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Offer Breakdown (Informational Only — Zero Payment) */}
        <div className="p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e5a52]">
            <span>{offer.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-jp">{offer.chineseName}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#7a1c1a] font-medium">{offer.savingsLabel}</span>
          </div>

          <h2 className="font-serif-display text-3xl md:text-4xl font-medium text-[#2a1210] mt-2 leading-tight">
            {offer.title}
          </h2>

          <p className="text-sm font-light text-[#6e5a52] mt-3 leading-relaxed">
            {offer.description}
          </p>

          {/* Key Offer Attributes */}
          <div className="mt-5 pt-4 border-t border-[#2a1210]/10 grid grid-cols-3 gap-2.5 text-center">
            <div className="bg-[#efe1d2] py-2.5 px-2">
              <Users className="w-4 h-4 mx-auto text-[#7a1c1a]" />
              <div className="text-[11px] text-[#6e5a52] mt-1">Portion</div>
              <div className="text-xs font-medium text-[#2a1210] mt-0.5">{offer.serves}</div>
            </div>
            <div className="bg-[#efe1d2] py-2.5 px-2">
              <Flame className="w-4 h-4 mx-auto text-[#7a1c1a]" />
              <div className="text-[11px] text-[#6e5a52] mt-1">Spice</div>
              <div className="text-xs font-medium text-[#2a1210] mt-0.5">{offer.spiceLevel}</div>
            </div>
            <div className="bg-[#efe1d2] py-2.5 px-2">
              <Clock className="w-4 h-4 mx-auto text-[#7a1c1a]" />
              <div className="text-[11px] text-[#6e5a52] mt-1">Availability</div>
              <div className="text-xs font-medium text-[#2a1210] mt-0.5 truncate">
                {offer.validHours.split('·')[0].trim()}
              </div>
            </div>
          </div>

          {/* Included Dishes */}
          <div className="mt-5 pt-4 border-t border-[#2a1210]/10">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#2a1210] mb-2.5">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#7a1c1a]" />
              <span>Included in This Offer</span>
            </div>
            <ul className="space-y-1.5 text-sm font-light text-[#2a1210]">
              {offer.includedDishes.map((dish) => (
                <li key={dish} className="flex items-start gap-2">
                  <span className="text-[#a8823c] mt-0.5" aria-hidden="true">•</span>
                  <span>{dish}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-xs text-[#6e5a52] italic">{offer.teaPairingNote}</p>

          {/* Dine-In Offer Rate & Voucher Copy Action (Zero Online Payment) */}
          <div className="mt-auto pt-6 border-t border-[#2a1210]/12 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-[#6e5a52]">In-House Offer Menu Rate</div>
                <div className="flex items-baseline gap-2.5 tabular-nums mt-0.5">
                  <span className="font-serif-display text-3xl font-medium text-[#2a1210]">
                    {offer.offerPrice}
                  </span>
                  <span className="text-sm text-[#6e5a52] line-through">{offer.regularPrice}</span>
                </div>
              </div>
              <div className="text-right text-xs text-[#6e5a52]">
                <div>{offer.validHours}</div>
                <div className="text-[#2a1210] font-medium mt-0.5">No online payment required</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyVoucher}
              className="w-full py-3.5 px-5 bg-[#7a1c1a] text-[#f7f2e9] text-xs font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 hover:bg-[#5f1413] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>VOUCHER CODE COPIED — {offer.voucherCode}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>COPY DINE-IN OFFER CODE ({offer.voucherCode})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
