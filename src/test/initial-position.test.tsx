import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// A section hash left in the address (an old #projects link, a shared URL) makes the
// browser jump straight down the page on open, so the page must start at the top.
describe("Initial page position", () => {
  let scrollCalls: number;
  const originalScrollTo = window.scrollTo;

  afterEach(() => {
    window.scrollTo = originalScrollTo;
    window.history.replaceState(null, "", "/");
  });

  it("drops a stale section hash and starts at the top", async () => {
    scrollCalls = 0;
    window.scrollTo = (() => {
      scrollCalls += 1;
    }) as typeof window.scrollTo;
    window.history.replaceState(null, "", "/#projects");

    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
    });

    await router.load();
    render(<RouterProvider router={router} />);

    await screen.findByRole("button", { name: /Proof of Concept/ });
    await waitFor(() => expect(window.location.hash).toBe(""));
    expect(scrollCalls).toBeGreaterThan(0);
  });

  it("leaves a hash-free address alone", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
    });

    await router.load();
    render(<RouterProvider router={router} />);

    await screen.findByRole("button", { name: /Proof of Concept/ });
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("");
  });
});
