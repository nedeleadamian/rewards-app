import { useState, useEffect, useCallback } from 'react';
import type { Offer } from '../types';
import { getOffers } from '../api';

const CACHE_KEY = 'offers_cache';
const CACHE_DURATION = 60 * 1000; // 60 seconds

const OffersList = () => {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchOffers = useCallback(async (isBackground: boolean) => {
        if (!isBackground) {
            setLoading(true);
        }
        setError(null);

        try {
            const data = await getOffers();
            setOffers(data);

            // Update cache
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                offers: data,
                timestamp: Date.now()
            }));
        } catch (err: any) {
            console.error(err);
            // Only show error if we don't have cached data to show?
            // Requirement says: "If error, show the error message."
            // But usually validation implies we shouldn't wipe out data on error if we have it.
            // However, strictly following requirement: "If error, show the error message."
            // I'll set error state.
            setError('Failed to load offers');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const checkCacheAndFetch = () => {
            const cachedData = localStorage.getItem(CACHE_KEY);
            let shouldFetch = true;

            if (cachedData) {
                try {
                    const parsed = JSON.parse(cachedData);
                    const { offers: cachedOffers, timestamp } = parsed;
                    const isFresh = (Date.now() - timestamp) < CACHE_DURATION;

                    if (cachedOffers && Array.isArray(cachedOffers)) {
                        setOffers(cachedOffers);
                        setLoading(false); // We have data, so no loading screen

                        if (isFresh) {
                            shouldFetch = false;
                        }
                    }
                } catch (e) {
                    console.error("Failed to parse offers cache", e);
                }
            }

            if (shouldFetch) {
                // If we have data (stale), isBackground=true. If no data, isBackground=false (already handled by init state, but passed logically)
                // Actually, if we setOffers above, loading is false. If we didn't, loading is true.
                // The fetchOffers logic above checks isBackground.
                // If we found cache, we set loading false. So isBackground effectively means "do we show loading spinner?".
                // If we found cache, we pass true (background). If not, we pass false (foreground).
                const hasData = !!cachedData;
                fetchOffers(hasData);
            }
        };

        checkCacheAndFetch();

        // Auto-refresh every 60 seconds
        const intervalId = setInterval(() => {
            fetchOffers(true); // Always background refresh on interval
        }, CACHE_DURATION);

        return () => clearInterval(intervalId);
    }, [fetchOffers]);

    return (
        <div className="card">
            <h2>Available Offers</h2>

            {loading && <div className="loading">Loading offers...</div>}

            {error && <div className="error-alert" style={{ position: 'static', marginBottom: '15px' }}>{error}</div>}

            <div className="offers-grid">
                {!loading && offers.length === 0 && !error && (
                    <p>No offers available at the moment.</p>
                )}

                {offers.map((offer) => (
                    <div key={offer.id} className="offer-item">
                        <div className="offer-header">
                            <span className="offer-title">{offer.title}</span>
                            <span className="offer-source">
                                Source: {offer.source}
                            </span>
                        </div>
                        <div className="offer-points">
                            +{offer.points} pts
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OffersList;
