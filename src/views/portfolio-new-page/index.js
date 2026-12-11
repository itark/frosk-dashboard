import { Grid, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import { useDataSource } from 'store/DataSourceContext';

const SOURCE_LABELS = {
    equity: 'Equity (OMX)',
    crypto: 'Coinbase (crypto)',
    'kraken-futures': 'Kraken Futures'
};

// "Portfolio" placeholder. Follows the global data-source switch (equity / Coinbase /
// Kraken Futures) like the other pages: fetch through apiUrl() and key the
// content on `source` so it remounts and refetches when the source changes.
// Replace the placeholder card with the real content once it is defined.
const PortfolioNewPage = () => {
    const { source, apiUrl } = useDataSource();

    return (
        <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
                <MainCard key={source} title={`Portfolio – ${SOURCE_LABELS[source] || source}`}>
                    <Typography variant="body2">Platshållare – här kommer innehållet. Backend: {apiUrl('')}</Typography>
                </MainCard>
            </Grid>
        </Grid>
    );
};

export default PortfolioNewPage;
