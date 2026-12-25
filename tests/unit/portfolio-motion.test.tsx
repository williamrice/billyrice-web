import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Reveal, SystemPortrait } from "@/components/PortfolioMotion";

const { preference } = vi.hoisted(() => ({ preference: vi.fn<() => boolean | null>() }));

vi.mock("framer-motion", async (importOriginal) => ({
  ...await importOriginal<typeof import("framer-motion")>(),
  useReducedMotion: preference,
}));

it("keeps initial reveal and portrait markup independent of the browser motion preference", () => {
  const content = (
    <>
      <Reveal>Heading</Reveal>
      <SystemPortrait>Portrait</SystemPortrait>
    </>
  );
  preference.mockReturnValue(null);
  const server = renderToStaticMarkup(content);
  preference.mockReturnValue(true);
  expect(renderToStaticMarkup(content)).toBe(server);
  expect(server.match(/data-portfolio-motion=/g)).toHaveLength(2);
});
