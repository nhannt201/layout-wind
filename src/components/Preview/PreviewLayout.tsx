import { Box } from '@mui/material';
import React from 'react';

export default function PreviewLayout() {
  return (
    <Box
      sx={{
        padding: 2,
        backgroundColor: '#efd2d2',
        height: '100%',
        overflow: 'auto',
      }}
    >
      <h1>Preview Layout</h1>
      <p>This is where your main content goes.</p>
    </Box>
  );
}
