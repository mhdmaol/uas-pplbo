import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { BuildProvider } from '../store/BuildContext';

export default function App() {
  return (
    <BuildProvider>
      <RouterProvider router={router} />
    </BuildProvider>
  );
}
