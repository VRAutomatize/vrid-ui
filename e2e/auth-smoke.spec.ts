import { expect, test } from "@playwright/test";

test.describe("conta VR Cloud — smoke público", () => {
  test("login mostra título principal e fluxo Google (desativado até env)", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { level: 1, name: "Entrar" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Continuar com Google/i })).toBeVisible();
    await expect(page.getByRole("textbox", { name: /e-mail/i })).toBeVisible();
    await expect(page.getByRole("textbox", { name: /^Senha$/ })).toBeVisible();
  });

  test("registo destaca criar conta VR Cloud", async ({ page }) => {
    await page.goto("/register");
    await expect(
      page.getByRole("heading", { level: 1, name: /Criar conta VR Cloud/i })
    ).toBeVisible();
  });

  test("OAuth login sem login_challenge sugere entrada VR Cloud", async ({ page }) => {
    await page.goto("/oauth/login");
    await expect(page.getByRole("link", { name: /Entrar na VR Cloud/i }).first()).toBeVisible();
  });

  test("recovery alinha ritmo espaçoso", async ({ page }) => {
    await page.goto("/recovery");
    await expect(
      page.getByRole("heading", { level: 1, name: /Recuperar acesso/i })
    ).toBeVisible();
  });

  test("verification usa cópias partilhadas da verificação", async ({ page }) => {
    await page.goto("/verification");
    await expect(page.getByLabel(/Código recebido/i)).toBeVisible();
  });
});
