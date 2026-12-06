
import { test, expect } from "@playwright/test";

test("un visiteur peut envoyer une demande de contact", async ({ page }) => {
    await page.goto("/contact");

    await expect(
        page.getByRole("heading", { name: "Contact et signalement" })
    ).toBeVisible();

    await page.getByLabel("Votre demande concerne...").selectOption("question");

    await page.getByLabel("Prénom").fill("Test automatisé");

    await page.getByLabel("Adresse e-mail").fill(
        "playwright-monitoring@example.com"
    );

    await page.getByLabel("Votre message").fill(
        "Message envoyé automatiquement dans le cadre du test quotidien de Girond'ogs."
    );

    await page.getByRole("button", {
        name: "Envoyer mon message",
    }).click();

    await expect(
        page.getByRole("status")
    ).toContainText("Votre message a bien été envoyé !");

    await expect(
        page.getByRole("link", { name: "Retour à l'accueil" })
    ).toBeVisible();
});
