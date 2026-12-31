import React from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

import AlbumDetails from "./AlbumDetails";

jest.mock("./AlbumTracks", () => () => <div data-testid="album-tracks" />);
jest.mock("Components/SquareImage", () => () => <div data-testid="cover" />);
jest.mock("Hooks", () => ({ useTimeString: () => "0:00" }));

test("uses intrinsic height for the stacked album details layout", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    flushSync(() => {
        root.render(
            <AlbumDetails
                album={{
                    artistName: "Artist",
                    cover_uri: "cover.jpg",
                    length: 0,
                    name: "Album",
                    track_uris: ["track:1"],
                }}
            />,
        );
    });

    expect(container.textContent).toContain("Artist");
    const styles = [...document.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules])
        .map((rule) => rule.cssText)
        .join("\n");
    expect(styles).toMatch(/position: relative/);
    expect(styles).toMatch(/height: auto/);

    root.unmount();
    container.remove();
});
