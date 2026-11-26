import { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import { gridSpacing } from 'store/constant';
import PortfolioDashboard from 'views/index-page/PortfolioDashboard';
import PortfolioSummary from 'views/index-page/PortfolioSummary';
import CryptoPortfolioCard from 'views/index-page/CryptoPortfolioCard';
import RegimeOverviewCard from './RegimeOverviewCard';
import { useDataSource } from 'store/DataSourceContext';

// Crypto has no daily portfolio (frosk.buildportfolio=false) — its positions
// live in the intraday portfolio, which the Intraday page already shows in
// full (IntradayPortfolioCard, same /portfolio/intraday* endpoints). Rendering
// PortfolioDashboard/PortfolioSummary here too for crypto would just duplicate
// that page, so this page shows CryptoPortfolioCard (the live, all-strategies
// view) for crypto, and the daily PortfolioDashboard/PortfolioSummary for
// equity, which is genuinely different data (the daily book, not intraday).
const PortfolioPage = () => {
    const [history, setHistory] = useState([]);
    const { source, isCrypto, apiUrl } = useDataSource();

    useEffect(() => {
        if (isCrypto) {
            setHistory([]);
            return;
        }
        fetch(apiUrl('/portfolio/history'))
            .then((res) => (res.ok ? res.json() : []))
            .then((items) => {
                // Keep empty snapshots: an empty daily book is a real state (e.g. HedgeIndex
                // regime sizing set topN to 0), not missing data. Filtering them out made the
                // page silently fall back to the last non-empty snapshot as if it were current.
                setHistory(Array.isArray(items) ? items : []);
            })
            .catch(() => setHistory([]));
    }, [source, isCrypto, apiUrl]);

    return (
        <Grid container spacing={gridSpacing}>
            {isCrypto ? (
                <Grid item xs={12}>
                    <CryptoPortfolioCard />
                </Grid>
            ) : (
                <>
                    <Grid item xs={12}>
                        <RegimeOverviewCard />
                    </Grid>
                    <Grid item xs={12}>
                        <PortfolioDashboard key={source} history={history} />
                    </Grid>
                    <Grid item xs={12}>
                        <PortfolioSummary history={history} />
                    </Grid>
                </>
            )}
        </Grid>
    );
};

export default PortfolioPage;
