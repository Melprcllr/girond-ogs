import { test, expect } from "@playwright/test";

test("un visiteur peut envoyer une demande de contact", async ({ page }) => {

    // Envoie le vrai POST via Playwright (côté Node) pour éviter le challenge
    // Tiger Protect qui cible le Chrome headless, puis renvoie la vraie réponse au front.
    await page.route("**/api/contact", async (route) => {
        if (route.request().method() !== "POST") {
            await route.fallback();
            return;
        }

        const response = await route.fetch();

        expect(
            response.status(),
            "L'API de contact doit répondre avec un succès"
        ).toBeLessThan(300);

        await route.fulfill({ response });
    });

    // Diagnostic réseau Playwright
    page.on("request", (request) => {
        if (request.url().includes("/api/contact")) {
            console.log("REQUÊTE PLAYWRIGHT :", {
                method: request.method(),
                url: request.url(),
                headers: request.headers(),
                body: request.postData(),
            });
        }
    });

    page.on("response", async (response) => {
        if (response.url().includes("/api/contact")) {
            console.log("RÉPONSE PLAYWRIGHT :", {
                status: response.status(),
                url: response.url(),
                headers: await response.allHeaders(),
            });
        }
    });

    page.on("requestfailed", (request) => {
        if (request.url().includes("/api/contact")) {
            console.log("REQUÊTE ÉCHOUÉE :", {
                method: request.method(),
                url: request.url(),
                error: request.failure()?.errorText,
            });
        }
    });

    page.on("console", (message) => {
        if (message.type() === "error") {
            console.log("ERREUR CONSOLE :", message.text());
        }
    });

    page.on("pageerror", (error) => {
        console.log("ERREUR JAVASCRIPT :", error.message);
    });

    // Diagnostic réseau Chromium via Chrome DevTools Protocol
    const cdp = await page.context().newCDPSession(page);

    await cdp.send("Network.enable");

    cdp.on("Network.requestWillBeSent", (event) => {
        if (event.request.url.includes("/api/contact")) {
            console.log("CHROMIUM REQUÊTE :", {
                method: event.request.method,
                url: event.request.url,
                headers: event.request.headers,
                initiator: event.initiator.type,
            });
        }
    });

    cdp.on("Network.requestWillBeSentExtraInfo", (event) => {
        console.log("CHROMIUM EN-TÊTES REQUÊTE :", event.headers);
    });

    cdp.on("Network.responseReceived", (event) => {
        if (event.response.url.includes("/api/contact")) {
            console.log("CHROMIUM RÉPONSE :", {
                status: event.response.status,
                url: event.response.url,
                headers: event.response.headers,
                protocol: event.response.protocol,
            });
        }
    });

    cdp.on("Network.responseReceivedExtraInfo", (event) => {
        console.log("CHROMIUM EN-TÊTES RÉPONSE :", {
            statusCode: event.statusCode,
            headers: event.headers,
            blockedCookies: event.blockedCookies,
        });
    });

    cdp.on("Network.loadingFailed", (event) => {
        console.log("CHROMIUM ÉCHEC RÉSEAU :", {
            requestId: event.requestId,
            errorText: event.errorText,
            blockedReason: event.blockedReason,
            corsErrorStatus: event.corsErrorStatus,
        });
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

    await cdp.detach();
});