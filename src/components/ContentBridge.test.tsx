import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import ContentBridge from "./ContentBridge";
import { StoreProvider } from "@/context/StoreContext";

function ChangingLabel() {
  const [changed, setChanged] = useState(false);
  return <><button onClick={() => setChanged(true)}>Change step</button><label>{changed ? "Item to return" : "Order reference"}</label></>;
}

describe("ContentBridge", () => {
  let host: HTMLDivElement;
  beforeEach(() => {
    host = document.createElement("div");
    host.id = "root";
    document.body.appendChild(host);
  });
  afterEach(() => host.remove());

  it("allows React to change text after the initial page scan", async () => {
    render(<MemoryRouter><StoreProvider><ContentBridge /><ChangingLabel /></StoreProvider></MemoryRouter>, { container: host });

    await waitFor(() => expect(screen.getByText("Order reference")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Change step" }));

    await waitFor(() => expect(screen.getByText("Item to return")).toBeInTheDocument());
    expect(screen.queryByText("Order reference")).not.toBeInTheDocument();
  });
});
