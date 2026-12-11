import { Box, Typography } from '@mui/material';

/**
 * Visible placeholder for a signals card when there is nothing to render — so a failed or
 * empty fetch no longer looks identical to "no data ever existed". Shown in place of the table.
 */
export default function SignalPlaceholder({ status, emptyText = 'No signals right now.' }) {
    const message =
        status === 'error'
            ? 'Could not load signals — retrying…'
            : status === 'loading'
                ? 'Loading…'
                : emptyText;

    return (
        <Box sx={{ px: 2, pb: 2 }}>
            <Typography variant="body2" sx={{ color: 'primary.light', opacity: 0.85 }}>
                {message}
            </Typography>
        </Box>
    );
}
