import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import { Provider } from 'react-redux';
import store from './redux/store';

import { ChakraProvider, extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  fonts: {
    heading: '"Syne", sans-serif',
    body: '"Plus Jakarta Sans", sans-serif',
  },
  colors: {
    brand: {
      50: '#f0f2ff',
      100: '#dee2ff',
      200: '#bac2ff',
      300: '#919cff',
      400: '#6d75ff',
      500: '#4a47ff', // Vivid Indigo
      600: '#3b34cc',
      700: '#2c2599',
      800: '#1d1766',
      900: '#0e0a33',
    },
    midnight: {
      50: '#e6e6e9',
      100: '#b3b3ba',
      200: '#80808c',
      300: '#4d4d5d',
      400: '#26263a',
      500: '#0f0f1a', // Deep Midnight
      600: '#0d0d17',
      700: '#0a0a12',
      800: '#08080d',
      900: '#040407',
    },
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === 'dark' ? 'midnight.500' : 'gray.50',
        color: props.colorMode === 'dark' ? 'whiteAlpha.900' : 'gray.800',
      },
    }),
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'bold',
        borderRadius: 'xl',
      },
      variants: {
        solid: (props) => ({
          bg: props.colorMode === 'dark' ? 'brand.500' : 'brand.600',
          color: 'white',
          _hover: {
            bg: props.colorMode === 'dark' ? 'brand.400' : 'brand.700',
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(74, 71, 255, 0.3)',
          },
          transition: 'all 0.2s ease-in-out',
        }),
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <Provider store={store}>
        <App />
      </Provider>
    </ChakraProvider>
  </React.StrictMode>,
);
