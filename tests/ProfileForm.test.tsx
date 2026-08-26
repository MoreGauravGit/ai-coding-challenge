import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfileForm from "../src/profile/ProfileForm";
import { BIO_MAX_LENGTH } from "../src/profile/profileValidation";

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), {
    target: { value },
  });
}

describe("ProfileForm", () => {
  it("disables submit when the form is invalid", () => {
    render(<ProfileForm />);

    expect(
      screen.getByRole("button", { name: "Save profile" }),
    ).toBeDisabled();
  });

  it("enables submit when the form is valid", () => {
    render(<ProfileForm />);

    fill("Display name", "Ada Lovelace");

    expect(
      screen.getByRole("button", { name: "Save profile" }),
    ).toBeEnabled();
  });

  it("shows inline errors near the relevant field", () => {
    render(<ProfileForm />);

    fill("Display name", " ");
    fill("Phone (optional)", "555");
    fill("Website (optional)", "example.com");

    expect(
      screen.getByText("Enter a display name."),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/phone number with a country code/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Enter a valid URL including http/https"),
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Display name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );

    expect(screen.getByLabelText("Website (optional)")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("clears the URL error when the invalid URL is corrected", () => {
    render(<ProfileForm />);

    const website = screen.getByLabelText("Website (optional)");

    fireEvent.change(website, {
      target: { value: "example.com" },
    });

    expect(
      screen.getByText("Enter a valid URL including http/https"),
    ).toBeInTheDocument();

    fireEvent.change(website, {
      target: { value: "https://example.com" },
    });

    expect(
      screen.queryByText("Enter a valid URL including http/https"),
    ).not.toBeInTheDocument();
  });

  it("keeps valid field values when another field fails", () => {
    render(<ProfileForm />);

    fill("Display name", "Ada Lovelace");
    fill("Website (optional)", "https://example.com");
    fill("Phone (optional)", "not-a-phone");

    expect(screen.getByLabelText("Display name")).toHaveValue(
      "Ada Lovelace",
    );

    expect(screen.getByLabelText("Website (optional)")).toHaveValue(
      "https://example.com",
    );

    expect(screen.getByLabelText("Phone (optional)")).toHaveValue(
      "not-a-phone",
    );

    expect(
      screen.getByRole("button", { name: "Save profile" }),
    ).toBeDisabled();
  });

  it("shows a success banner after valid submission", () => {
    render(<ProfileForm />);

    fill("Display name", "Ada Lovelace");
    fill("Phone (optional)", "+14155552671");
    fill("Website (optional)", "https://example.com");
    fill("Bio", "Mathematician");

    fireEvent.click(
      screen.getByRole("button", { name: "Save profile" }),
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Profile saved.",
    );
  });

  it("does not clear fields after successful submission", () => {
    render(<ProfileForm />);

    fill("Display name", "Ada Lovelace");
    fill("Phone (optional)", "+14155552671");
    fill("Website (optional)", "https://example.com");
    fill("Bio", "Mathematician");

    fireEvent.click(
      screen.getByRole("button", { name: "Save profile" }),
    );

    expect(screen.getByLabelText("Display name")).toHaveValue(
      "Ada Lovelace",
    );

    expect(screen.getByLabelText("Phone (optional)")).toHaveValue(
      "+14155552671",
    );

    expect(screen.getByLabelText("Website (optional)")).toHaveValue(
      "https://example.com",
    );

    expect(screen.getByLabelText("Bio")).toHaveValue(
      "Mathematician",
    );
  });

  it("enforces the bio length limit on the field", () => {
    render(<ProfileForm />);

    expect(screen.getByLabelText("Bio")).toHaveAttribute(
      "maxLength",
      String(BIO_MAX_LENGTH),
    );
  });

  it("allows the optional phone and website fields to remain empty", () => {
    render(<ProfileForm />);

    fill("Display name", "Ada Lovelace");

    expect(
      screen.getByLabelText("Phone (optional)"),
    ).toHaveValue("");

    expect(
      screen.getByLabelText("Website (optional)"),
    ).toHaveValue("");

    expect(
      screen.getByRole("button", { name: "Save profile" }),
    ).toBeEnabled();
  });
});