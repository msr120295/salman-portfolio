import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// A #projects hash in the address makes the browser jump straight to the Projects
// section the next time the page is opened, so the filter must live only in ?type=.
describe("Projects filter", () => {
  it("writes the filter to the query string and never to the hash", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
    });

    await router.load();
    render(<RouterProvider router={router} />);

    const button = await screen.findByRole("button", { name: /Proof of Concept/ });
    fireEvent.click(button);

    expect(router.state.location.search.type).toBe("poc");
    expect(router.state.location.hash).toBe("");
  });
});
