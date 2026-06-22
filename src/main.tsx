import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";

import { INGEST_PATH, QUERY_PATH, ROOT_PATH } from "./constants/routes";
import Home from "./features/home/Home";
import Ingest from "./features/ingest/Ingest";
import Layout from "./features/layout/Layout";
import Query from "./features/query/Query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path={ROOT_PATH} element={<Layout />}>
            <Route index element={<Home />} />
            <Route path={QUERY_PATH} element={<Query />} />
            <Route path={INGEST_PATH} element={<Ingest />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
