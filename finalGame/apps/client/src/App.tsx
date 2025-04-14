import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createTRPCClient, httpBatchLink } from '@trpc/client';
import { useState } from 'react';
import { TRPCProvider } from './utils/trpc';
import type { AppRouter } from '../../server/src/routers/appRouter';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainMenuPage from './pages/MainPage';
import MainGamePage from './pages/MainGamePage';
import MainGamePageLoaded from './pages/loadMainGame';
import GameSettings from './pages/Settings';
import GameHelpPage from './pages/Help';
import IndexPage from './pages';
import { ThemeProvider } from './ThemeContext'; // Adjust the import path as needed
import CreateAccountPage from './pages/createAccount';
import CreateCampaignPage from './pages/createCampaign';
import CampaignListPage from './pages/showCampaigns';

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // With SSR, we usually want to set some default staleTime
        // above 0 to avoid refetching immediately on the client
        staleTime: 60 * 1000,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;
function getQueryClient() {
  if (typeof window === "undefined") {
    // Server: always make a new query client
    return makeQueryClient();
  } else {
    // Browser: make a new query client if we don't already have one
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

function App() {
  const queryClient = getQueryClient();
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({
      links: [
        httpBatchLink({
          url: "http://localhost:5173/api/trpc",
        }),
      ],
    }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        <ThemeProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<IndexPage />} />
              <Route path="/main_menu" element={<MainMenuPage />} />
              <Route path="/new_game" element={<MainGamePage />} />
              <Route path="/load_game" element={<MainGamePageLoaded />} />
              <Route path="/settings" element={<GameSettings />} />
              <Route path="/help" element={<GameHelpPage />} />
              <Route path="/create_account" element={<CreateAccountPage />} />
              <Route path="/create_campaign" element={<CreateCampaignPage />} />
<<<<<<< HEAD
              <Route path="/create_character" element={<CreateCharacterPage />} />
=======
>>>>>>> ca60fb12b1919a4ef1b973294ae661d43406151a
              <Route path="/campaign_list" element={<CampaignListPage />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </TRPCProvider>
    </QueryClientProvider>
  );
}

export default App;
