import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ConceptCard } from "@/components/ConceptCard";
import { WaitlistExperience } from "@/components/WaitlistExperience";

const drawingCalls = (globalThis as typeof globalThis & { __cardDrawingCalls: string[] }).__cardDrawingCalls;

function EditableCard() {
  const [name, setName] = useState("");
  return <ConceptCard idea="A robot that waters my plants" name={name} onNameChange={setName}/>;
}

describe("concept card", () => {
  beforeEach(() => { drawingCalls.length = 0; });

  it("updates its canvas card from the editable name and downloads a portrait PNG", async () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    render(<EditableCard/>);
    const canvas = screen.getByRole("img", { name: /A robot that waters my plants/ });
    expect(canvas).toHaveProperty("width", 1080);
    expect(canvas).toHaveProperty("height", 1350);
    expect(drawingCalls).toContain("A robot that waters my plants");

    fireEvent.change(screen.getByLabelText("NAME YOUR ROBOT"), { target: { value: "LEAF-BOT-01" } });
    expect(await screen.findByRole("img", { name: /LEAF-BOT-01/ })).toBeInTheDocument();
    expect(drawingCalls).toContain("LEAF-BOT-01");

    fireEvent.click(screen.getByRole("button", { name: /Download PNG/ }));
    await screen.findByText("Your 1080 × 1350 card is ready.");
    expect(click).toHaveBeenCalled();
  });
});

describe("waitlist journey", () => {
  it("shows the intentional Blog empty state without inventing articles", () => {
    render(<WaitlistExperience backendConfigured/>);

    expect(screen.getByRole("heading", { name: "Blog" })).toBeInTheDocument();
    expect(screen.getByText("Ideas, guides, and stories about building robots. Our first articles are on the way.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore the blog/ })).toHaveAttribute("href", "/blog");
  });

  it("shows supplied published articles as linked homepage cards", () => {
    render(<WaitlistExperience backendConfigured blogPosts={[{
      slug: "building-small-robots",
      title: "Building small robots",
      date: "2026-04-03",
      description: "A guide to getting started with a first robotics project.",
    }]}/>);

    expect(screen.getByRole("link", { name: /Building small robots/ })).toHaveAttribute("href", "/blog/building-small-robots");
    expect(screen.getByText("April 3, 2026")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View all articles/ })).toHaveAttribute("href", "/blog");
  });

  it("captures an editable idea locally, preserves it through signup, and confirms only after acknowledgment", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 201, json: async () => ({ status: "joined" }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<WaitlistExperience backendConfigured/>);

    const prompt = screen.getByRole("textbox", { name: "What do you want to build?" });
    fireEvent.click(screen.getByRole("button", { name: "A plant-watering robot" }));
    expect(prompt).toHaveValue("A plant-watering robot");
    fireEvent.change(prompt, { target: { value: "A quiet robot that waters my plants" } });
    fireEvent.click(screen.getByRole("button", { name: "Explore my idea" }));
    expect(await screen.findByText("CONCEPT CAPTURED")).toBeInTheDocument();
    expect(screen.getByText("A quiet robot that waters my plants", { selector: ".idea-quote" })).toBeInTheDocument();

    fireEvent.click(await screen.findByRole("button", { name: /Save my idea & get early access/ }));
    expect(await screen.findByRole("heading", { name: "Become an early builder." })).toBeInTheDocument();
    expect(screen.getByText("A quiet robot that waters my plants", { selector: ".attached-idea p" })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("EMAIL ADDRESS"), { target: { value: "builder@example.com" } });
    fireEvent.submit(screen.getByRole("button", { name: /Join the waitlist/ }).closest("form")!);

    expect(await screen.findByRole("heading", { name: "You're officially an early builder." })).toBeInTheDocument();
    expect(document.querySelector(".confirmation-head p")?.textContent).toBe("Your idea is saved. We'll keep you updated as we build Zappd.");
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ email: "builder@example.com", robotIdea: "A quiet robot that waters my plants" });
    expect(screen.getByRole("img", { name: /A quiet robot that waters my plants/ })).toBeInTheDocument();
  });

  it("allows newlines and uses Ctrl or Command plus Enter to capture the idea", async () => {
    render(<WaitlistExperience backendConfigured/>);
    const prompt = screen.getByRole("textbox", { name: "What do you want to build?" });
    fireEvent.change(prompt, { target: { value: "A robot that can\ncarry groceries" } });
    fireEvent.keyDown(prompt, { key: "Enter" });
    expect(prompt).toHaveValue("A robot that can\ncarry groceries");

    fireEvent.keyDown(prompt, { key: "Enter", ctrlKey: true });
    expect(await screen.findByText("CONCEPT CAPTURED")).toBeInTheDocument();
    expect(document.querySelector(".idea-quote")?.textContent).toBe("A robot that can\ncarry groceries");
  });

  it("preserves the concept and email when signup closes and opens again", async () => {
    render(<WaitlistExperience backendConfigured/>);
    fireEvent.change(screen.getByRole("textbox", { name: "What do you want to build?" }), { target: { value: "A tiny sorting robot" } });
    fireEvent.click(screen.getByRole("button", { name: "Explore my idea" }));
    fireEvent.click(await screen.findByRole("button", { name: /Save my idea & get early access/ }));
    fireEvent.change(screen.getByLabelText("EMAIL ADDRESS"), { target: { value: "draft@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Close signup" }));

    expect(await screen.findByText("CONCEPT CAPTURED")).toBeInTheDocument();
    fireEvent.click(await screen.findByRole("button", { name: /Save my idea & get early access/ }));
    expect(await screen.findByLabelText("EMAIL ADDRESS")).toHaveValue("draft@example.com");
    expect(screen.getByText("A tiny sorting robot", { selector: ".attached-idea p" })).toBeInTheDocument();
  });

  it("does not accept a success-looking payload from a non-2xx response", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 503, json: async () => ({ status: "joined" }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<WaitlistExperience backendConfigured/>);
    fireEvent.click(within(screen.getByRole("banner")).getByRole("button", { name: "Join waitlist" }));
    fireEvent.change(screen.getByLabelText("EMAIL ADDRESS"), { target: { value: "builder@example.com" } });
    fireEvent.submit(screen.getByRole("button", { name: /Join the waitlist/ }).closest("form")!);

    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't confirm your spot.");
    expect(screen.queryByRole("heading", { name: "You're officially an early builder." })).not.toBeInTheDocument();
  });

  it("keeps the form in an error state when the backend returns 503", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 503, json: async () => ({ status: "unavailable", message: "Waitlist signup is temporarily unavailable." }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<WaitlistExperience backendConfigured={false}/>);
    fireEvent.click(within(screen.getByRole("banner")).getByRole("button", { name: "Join waitlist" }));
    fireEvent.change(screen.getByLabelText("EMAIL ADDRESS"), { target: { value: "builder@example.com" } });
    fireEvent.submit(screen.getByRole("button", { name: /Join the waitlist/ }).closest("form")!);

    expect(await screen.findByRole("alert")).toHaveTextContent("Waitlist signup is temporarily unavailable.");
    expect(screen.queryByRole("heading", { name: "You're officially an early builder." })).not.toBeInTheDocument();
    expect(screen.getByText(/WAITLIST STORAGE NOT CONFIGURED/)).toBeInTheDocument();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  });

  it("does not claim an idea was saved for an existing signup", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ status: "already_joined" }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<WaitlistExperience backendConfigured/>);
    fireEvent.change(screen.getByRole("textbox", { name: "What do you want to build?" }), { target: { value: "A new concept" } });
    fireEvent.click(screen.getByRole("button", { name: "Explore my idea" }));
    fireEvent.click(await screen.findByRole("button", { name: /Save my idea & get early access/ }));
    fireEvent.change(screen.getByLabelText("EMAIL ADDRESS"), { target: { value: "existing@example.com" } });
    fireEvent.submit(screen.getByRole("button", { name: /Join the waitlist/ }).closest("form")!);

    expect(await screen.findByRole("heading", { name: "You're officially an early builder." })).toBeInTheDocument();
    expect(screen.getByText(/already on the list/)).toBeInTheDocument();
    expect(screen.queryByText(/Your idea is saved/)).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /A new concept/ })).toBeInTheDocument();
  });
});
