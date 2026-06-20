import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

interface KpiKriCardProps {
  title: string;
  value: string;
  trend?: string;
  type: 'kpi' | 'kri';
}

export const KpiKriCard: React.FC<KpiKriCardProps> = ({ title, value, trend, type }) => {
  const borderColor = type === 'kpi' ? 'success.main' : 'error.main';
  const textColor = type === 'kpi' ? 'success.dark' : 'error.dark';

  return (
    <Card sx={{ borderLeft: 4, borderColor: borderColor, height: '100%' }}>
      <CardContent>
        <Typography color="text.secondary" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h5" component="div" sx={{ color: textColor, fontWeight: 'bold' }}>
          {value}
        </Typography>
        {trend && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            {trend}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
