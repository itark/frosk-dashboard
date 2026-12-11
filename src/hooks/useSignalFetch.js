import { useEffect, useState } from 'react';
import { useDataSource } from 'store/DataSourceContext';

/**
 * Polls a signals endpoint with proper error handling.
 *
 * Hardens the previously fragile pattern (`fetch(...).then(r => r.json())` with no
 * `res.ok` check, no `.catch`, no retry) that left cards silently blank forever on any
 * transient failure — a backend restart window, the selected source's process being down,
 * or a connectivity hiccup. Here:
 *  - a non-2xx response or network error is caught and surfaced as status 'error';
 *  - the last successful data is kept on a transient error (no blanking);
 *  - the data resets when the source changes (so one backend's data never shows under another);
 *  - it re-polls every `intervalMs` so a card recovers on its own once the backend is back.
 *
 * @returns {{ data: any[], status: 'loading'|'ok'|'error' }}
 */
export default function useSignalFetch(path, { intervalMs = 60000 } = {}) {
    const [data, setData] = useState([]);
    const [status, setStatus] = useState('loading');
    const { source, apiUrl } = useDataSource();

    useEffect(() => {
        let cancelled = false;
        // New source => don't show the previous backend's rows while the new ones load.
        setData([]);
        setStatus('loading');

        const load = () => {
            fetch(apiUrl(path))
                .then((res) => {
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    return res.json();
                })
                .then((result) => {
                    if (cancelled) return;
                    setData(Array.isArray(result) ? result : []);
                    setStatus('ok');
                })
                .catch((err) => {
                    if (cancelled) return;
                    // Keep last-known data; just flag the error so the card can show a note.
                    console.warn(`signal fetch failed: ${path}`, err);
                    setStatus('error');
                });
        };

        load();
        const id = setInterval(load, intervalMs);
        return () => {
            cancelled = true;
            clearInterval(id);
        };
    }, [source, apiUrl, path, intervalMs]);

    return { data, status };
}
