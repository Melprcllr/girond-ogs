
import process from "node:process";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";

// On simule Resend pour ne jamais envoyer de vrais emails pendant les tests.
const { mockSend } = vi.hoisted(() => ({
    mockSend: vi.fn(),
}));

vi.mock("resend", () => ({
    Resend: vi.fn(function ResendMock() {
        return {
            emails: {
                send: mockSend,
            },
        };
    }),
}));

import { Resend } from "resend";
import { sendContactEmail } from "../src/services/email.service.js";

describe("sendContactEmail", () => {
    const originalEnv = process.env;

    const contactData = {
    reason: "question" as const,
    firstName: "Melissa",
    email: "test@example.com",
    message: "Voici un message suffisamment long pour le test.",
    proposedPlace: undefined,
    commune: undefined,
    selectedPlaceId: undefined,
    reportType: undefined,
};

    beforeEach(() => {
        vi.clearAllMocks();

        process.env = {
            ...originalEnv,
            RESEND_API_KEY: "re_test",
            RESEND_FROM_EMAIL: "contact@girondogs.fr",
            EMAIL_MODE: "redirect",
            EMAIL_TEST_RECIPIENT: "tests@girondogs.fr",
            CONTACT_RECIPIENT_EMAIL: "contact@girondogs.fr",
        };

        mockSend
            .mockResolvedValueOnce({
                data: { id: "email-notification-test" },
                error: null,
            })
            .mockResolvedValueOnce({
                data: { id: "email-confirmation-test" },
                error: null,
            });
    });

    afterEach(() => {
        process.env = originalEnv;
    });

    it("should send both emails and return their IDs", async () => {
        const result = await sendContactEmail(contactData);

        expect(Resend).toHaveBeenCalledWith("re_test");
        expect(mockSend).toHaveBeenCalledTimes(2);

        expect(mockSend).toHaveBeenNthCalledWith(
            1,
            expect.objectContaining({
                to: "tests@girondogs.fr",
                subject: expect.stringContaining("Question"),
            })
        );

        expect(mockSend).toHaveBeenNthCalledWith(
            2,
            expect.objectContaining({
                to: "tests@girondogs.fr",
                subject: "Girond'ogs – Confirmation de votre demande",
            })
        );

        expect(result).toEqual({
            notificationEmailId: "email-notification-test",
            confirmationEmailId: "email-confirmation-test",
        });
    });

    it("should throw an error if the notification email fails", async () => {
        mockSend.mockReset();
        mockSend
            .mockResolvedValueOnce({
                data: null,
                error: { message: "Erreur notification" },
            })
            .mockResolvedValueOnce({
                data: { id: "email-confirmation-test" },
                error: null,
            });

        await expect(sendContactEmail(contactData)).rejects.toThrow(
            "Échec de l'envoi de la notification : Erreur notification"
        );
    });

    it("should throw an error if the confirmation email fails", async () => {
        mockSend.mockReset();
        mockSend
            .mockResolvedValueOnce({
                data: { id: "email-notification-test" },
                error: null,
            })
            .mockResolvedValueOnce({
                data: null,
                error: { message: "Erreur confirmation" },
            });

        await expect(sendContactEmail(contactData)).rejects.toThrow(
            "Échec de l'envoi de la confirmation : Erreur confirmation"
        );
    });
});
