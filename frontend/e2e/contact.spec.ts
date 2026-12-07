
import { test, expect } from "@playwright/test";

test("un visiteur peut envoyer une demande de contact", async ({ page }) => {
    // Diagnostic des requêtes réseau
page.on("request", (request) => {
    if (request.url().includes("/api/contact")) {
        console.log("REQUÊTE API :", {
            method: request.method(),
            url: request.url(),
            headers: request.headers(),
            body: request.postData(),
        });
    }
});

    page.on("requestfailed", (request) => {
        console.log(
            "REQUÊTE ÉCHOUÉE :",
            request.url(),
            request.failure()?.errorText
        );
    });

    page.on("response", (response) => {
        if (response.url().includes("/api/contact")) {
            console.log("RÉPONSE API :", response.status(), response.url());
        }
    });

    page.on("console", (message) => {
        if (message.type() === "error") {
            console.log("ERREUR CONSOLE :", message.text());
        }
    });

    await page.goto("/contact");

    // Fermer l'alerte saisonnière si elle apparaît.
    const seasonalAlert = page.getByRole("dialog", {
        name: "Les précautions actuelles à prendre en Gironde",
    });

    if (await seasonalAlert.isVisible().catch(() => false)) {
        await seasonalAlert.getByRole("button", {
            name: "Fermer la fenêtre",
        }).click();
    }

    // Refuser les cookies si la fenêtre de consentement apparaît.
    const cookieConsent = page.getByRole("dialog", {
        name: "Respect de votre vie privée",
    });

    if (await cookieConsent.isVisible().catch(() => false)) {
        await cookieConsent.getByRole("button", {
            name: "Tout refuser",
        }).click();
    }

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
        page.getByRole("link", {
            name: "Retour à l'accueil",
            exact: true,
        })
    ).toBeVisible();
});
