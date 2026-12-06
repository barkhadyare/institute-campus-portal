import type { ComponentType } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

// The institute's published contact number and WhatsApp line must stay exactly as
// the institute stated them, so the rendered page is checked rather than a copy
// of the values.
describe("Contact details", () => {
  it("shows the phone number and links it to a call", () => {
    const Page = Route.options.component as ComponentType;
    render(<Page />);

    const phone = screen.getByText("+252 67 208 0964");
    expect(phone.closest("a")?.getAttribute("href")).toBe("tel:+252672080964");
  });

  it("links WhatsApp to the same number on wa.me", () => {
    const Page = Route.options.component as ComponentType;
    render(<Page />);

    const links = screen
      .getAllByRole("link", { name: /whatsapp/i })
      .map((a) => a.getAttribute("href"));
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) expect(href).toBe("https://wa.me/252672080964");
  });
});
