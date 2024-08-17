import PreviewLayout from './Preview/PreviewLayout';
import RightSidebar from './Sidebar/RightSidebar';
import React from 'react';
import MainLayout from './Layout/MainLayout';

export default function HomePage() {
  return (
    <MainLayout mainContent={<PreviewLayout />} sidebar={<RightSidebar />} />
  );
}
