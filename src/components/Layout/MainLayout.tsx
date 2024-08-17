import { Grid } from '@mui/material';

export default function MainLayout({
  mainContent,
  sidebar,
}: {
  mainContent?: React.ReactNode;
  sidebar?: React.ReactNode;
}) {
  return (
    <Grid container sx={{ height: '100vh', overflow: 'hidden' }}>
      <Grid item xs={12} md={8} sx={{ height: '100%' }}>
        {mainContent}
      </Grid>
      <Grid
        item
        xs={12}
        md={4}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '4mm ridge rgba(211, 220, 50, .6)',
        }}
      >
        {sidebar}
      </Grid>
    </Grid>
  );
}
