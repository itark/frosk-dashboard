import { useEffect, useState } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import { Avatar, Box, Chip, List, ListItem, ListItemAvatar, ListItemText, Typography, Select, MenuItem } from '@mui/material';
import Chart from 'react-apexcharts';
import MainCard from 'ui-component/cards/MainCard';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import { useDataSource } from 'store/DataSourceContext';

const CardWrapper = styled(MainCard)(({ theme }) => ({
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.light,
    overflow: 'hidden',
    position: 'relative',
    '&:after': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: `linear-gradient(210.04deg, ${theme.palette.primary[200]} -50.94%, rgba(144, 202, 249, 0) 83.49%)`,
        borderRadius: '50%',
        top: -30,
        right: -180
    },
    '&:before': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: `linear-gradient(140.9deg, ${theme.palette.primary[200]} -14.02%, rgba(144, 202, 249, 0) 77.58%)`,
        borderRadius: '50%',
        top: -160,
        right: -130
    }
}));

// Mirror of HedgeIndexService.regimeLabel() buckets. The band ceilings drive
// both the chart background annotations and the current-regime chip colour, so
// the timeline reads the same as the score badge the backend already serves.
const REGIME_BANDS = [
    { from: 0, to: 3, label: 'Strong Risk-On', color: '#00C853', chip: 'success' },
    { from: 4, to: 7, label: 'Cautious / Transition', color: '#FFB300', chip: 'warning' },
    { from: 8, to: 11, label: 'Neutral / Defensive', color: '#FB8C00', chip: 'warning' },
    { from: 12, to: 16, label: 'Strong Risk-Off', color: '#FF1744', chip: 'error' }
];

const bandFor = (regime) => REGIME_BANDS.find((b) => b.label === regime);

const RANGE_OPTIONS = [
    { label: '30 days', value: 30 },
    { label: '90 days', value: 90 },
    { label: '6 months', value: 180 },
    { label: '1 year', value: 365 }
];

const RegimeOverviewCard = () => {
    const theme = useTheme();
    const { apiUrl, source } = useDataSource();
    const [days, setDays] = useState(180);
    const [current, setCurrent] = useState(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetch(apiUrl('/hedgeindex/score'))
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => setCurrent(d))
            .catch(() => setCurrent(null));
    }, [source, apiUrl]);

    useEffect(() => {
        fetch(apiUrl(`/hedgeindex/history?days=${days}`))
            .then((r) => (r.ok ? r.json() : []))
            .then((items) => setHistory(Array.isArray(items) ? items : []))
            .catch(() => setHistory([]));
    }, [source, apiUrl, days]);

    const points = history
        .filter((h) => h && h.date)
        .map((h) => ({ x: new Date(h.date).getTime(), y: h.score }));

    const maxScore = points.reduce((m, p) => Math.max(m, p.y), 0);
    const yMax = Math.max(12, Math.ceil((maxScore + 1) / 2) * 2);
    const currentBand = current ? bandFor(current.regime) : null;

    const series = [{ name: 'Hedge score', data: points }];

    const options = {
        chart: {
            type: 'area',
            toolbar: { show: false },
            background: 'transparent',
            animations: { enabled: false }
        },
        theme: { mode: 'dark' },
        // Step line: the backend carries each indicator's state forward between
        // change events, so the score is a step function, not a smooth trend.
        stroke: { curve: 'stepline', width: 2 },
        colors: ['#fff'],
        fill: {
            type: 'gradient',
            gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.05 }
        },
        dataLabels: { enabled: false },
        xaxis: {
            type: 'datetime',
            labels: { style: { colors: theme.palette.primary.light }, datetimeUTC: false },
            axisBorder: { color: theme.palette.primary[800] },
            axisTicks: { color: theme.palette.primary[800] }
        },
        yaxis: {
            min: 0,
            max: yMax,
            tickAmount: Math.min(yMax, 8),
            labels: {
                style: { colors: theme.palette.primary.light },
                formatter: (val) => Math.round(val).toString()
            }
        },
        grid: { borderColor: theme.palette.primary[800], strokeDashArray: 4 },
        tooltip: {
            theme: 'dark',
            x: { format: 'yyyy-MM-dd' },
            y: {
                formatter: (val) => {
                    const band = REGIME_BANDS.find((b) => val >= b.from && val <= b.to);
                    return `${Math.round(val)} — ${band ? band.label : ''}`;
                }
            }
        },
        legend: { show: false },
        annotations: {
            yaxis: REGIME_BANDS.map((b) => ({
                y: b.from,
                y2: Math.min(b.to + 1, yMax),
                fillColor: b.color,
                opacity: 0.12,
                borderColor: 'transparent',
                label: {
                    text: b.label,
                    position: 'left',
                    textAnchor: 'start',
                    offsetX: 6,
                    style: {
                        color: '#fff',
                        background: b.color,
                        fontSize: '10px'
                    }
                }
            }))
        }
    };

    return (
        <MainCard>
            <CardWrapper border={false} content={false}>
                <Box sx={{ p: 2 }}>
                    <List sx={{ py: 0 }}>
                        <ListItem alignItems="center" disableGutters sx={{ py: 0 }}>
                            <ListItemAvatar>
                                <Avatar
                                    variant="rounded"
                                    sx={{
                                        ...theme.typography.commonAvatar,
                                        ...theme.typography.largeAvatar,
                                        backgroundColor: theme.palette.primary[800],
                                        color: '#fff'
                                    }}
                                >
                                    <ShieldOutlinedIcon fontSize="inherit" />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                                sx={{ py: 0, mt: 0.45, mb: 0.45 }}
                                primary={
                                    <Typography variant="h4" sx={{ color: '#fff' }}>
                                        Regime Overview
                                    </Typography>
                                }
                                secondary={
                                    <Typography variant="subtitle2" sx={{ color: 'primary.light', mt: 0.25 }}>
                                        HedgeIndex — 13 macro signals gating equity entries
                                    </Typography>
                                }
                            />
                            <Select
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                size="small"
                                sx={{
                                    color: '#fff',
                                    mr: 2,
                                    minWidth: 120,
                                    '.MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary[200] },
                                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#fff' },
                                    '.MuiSvgIcon-root': { color: '#fff' }
                                }}
                            >
                                {RANGE_OPTIONS.map((o) => (
                                    <MenuItem key={o.value} value={o.value}>
                                        {o.label}
                                    </MenuItem>
                                ))}
                            </Select>
                            {current && (
                                <Box textAlign="right">
                                    <Typography variant="h2" sx={{ color: '#fff', lineHeight: 1 }}>
                                        {current.score}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'primary.light' }}>
                                        current score
                                    </Typography>
                                </Box>
                            )}
                        </ListItem>
                    </List>
                </Box>

                {current && (
                    <Box sx={{ px: 2, pb: 1 }}>
                        <Chip
                            label={`${current.regime} (score ${current.score})`}
                            size="small"
                            color={currentBand ? currentBand.chip : 'default'}
                            sx={{ fontWeight: 600, mr: 1 }}
                        />
                        <Typography variant="caption" sx={{ color: 'primary.light' }}>
                            as of {current.date}
                        </Typography>
                    </Box>
                )}

                <Box sx={{ px: 1, pb: 1 }}>
                    {points.length > 0 ? (
                        <Chart options={options} series={series} type="area" height={320} />
                    ) : (
                        <Box sx={{ p: 3 }}>
                            <Typography variant="body2" sx={{ color: 'primary.light' }}>
                                No HedgeIndex history for this range.
                            </Typography>
                        </Box>
                    )}
                </Box>
            </CardWrapper>
        </MainCard>
    );
};

export default RegimeOverviewCard;
