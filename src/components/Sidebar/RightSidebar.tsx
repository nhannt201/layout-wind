import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
} from '@mui/material';
import React, { useState } from 'react';

export default function RightSidebar() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [checked, setChecked] = useState(false);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <>
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <Stack
          sx={{
            padding: 2,
            backgroundColor: '#e0e0e0',
            height: '100%',
          }}
        >
          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="sidebar tabs"
          >
            <Tab label="Tab 1" />
            <Tab label="Tab 2" />
            <Tab label="Tab 3" />
          </Tabs>

          {/* Tab Content */}
          {activeTab === 0 && (
            <Box sx={{ mt: 2 }}>
              <h2>Group 1</h2>
              <TextField
                label="Input Field"
                variant="outlined"
                fullWidth
                margin="normal"
              />
              <FormControl fullWidth margin="normal">
                <InputLabel id="select-label">Selection</InputLabel>
                <Select
                  labelId="select-label"
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value as string)}
                  label="Selection"
                >
                  <MenuItem value="option1">Option 1</MenuItem>
                  <MenuItem value="option2">Option 2</MenuItem>
                  <MenuItem value="option3">Option 3</MenuItem>
                </Select>
              </FormControl>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    color="primary"
                  />
                }
                label="Check me"
              />
            </Box>
          )}

          {activeTab === 1 && (
            <Box sx={{ mt: 2 }}>
              <h2>Group 2</h2>
              <p>Content for Tab 2.</p>
            </Box>
          )}

          {activeTab === 2 && (
            <Box sx={{ mt: 2 }}>
              <h2>Group 3</h2>
              <p>Content for Tab 3.</p>
            </Box>
          )}
        </Stack>
      </Box>
      <Box sx={{ padding: 2, backgroundColor: '#e0e0e0' }}>
        <Button variant="contained" color="primary" fullWidth>
          Preview
        </Button>
      </Box>
    </>
  );
}
