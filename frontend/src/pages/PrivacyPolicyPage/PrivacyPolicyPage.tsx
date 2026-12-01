
import SiteNavigation from "../../components/organisms/SiteNavigation/SiteNavigation";
import "./../LegalNoticePage/LegalNoticePage.scss";

function PrivacyPolicyPage() {
    return (
        <>
            <SiteNavigation />

            <main className="legal-page">
                <header className="legal-page__header">
                    <p className="legal-page__eyebrow">Girond'ogs</p>
                    <h1>Politique de confidentialité</h1>
                    <p>
                        Cette page explique quelles données sont
                        susceptibles d'être collectées lorsque vous
                        utilisez Girond'ogs et comment elles sont
                        traitées.
                    </p>
                </header>

                <section className="legal-page__section">
                    <h2>1. Responsable du traitement</h2>
                    <p>
                        Le traitement des données personnelles
                        collectées sur Girond'ogs est effectué sous
                        la responsabilité de l'éditeur du site.
                    </p>
                    <p>
                        Pour toute question ou demande relative à
                        vos données personnelles, vous pouvez
                        contacter l'éditeur à l'adresse :
                        {" "}
                        <a href="mailto:contact@girondogs.fr">
                            contact@girondogs.fr
                        </a>.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>2. Données collectées</h2>
                    <p>
                        La consultation du site ne nécessite pas
                        la création d'un compte et aucun profil
                        utilisateur n'est créé.
                    </p>
                    <p>
                        Lorsque vous utilisez le formulaire de
                        contact, les informations suivantes peuvent
                        être collectées :
                    </p>
                    <ul>
                        <li>Votre prénom ;</li>
                        <li>Votre adresse e-mail ;</li>
                        <li>Le motif de votre demande ;</li>
                        <li>Le contenu de votre message ;</li>
                        <li>
                            Selon votre demande, le nom d'un lieu
                            proposé, une commune, l'identifiant
                            d'un lieu ou le type de signalement.
                        </li>
                    </ul>
                    <p>
                        Certains champs sont facultatifs et ne sont
                        demandés que selon le motif sélectionné
                        dans le formulaire.
                    </p>
                    <p>
                        Lorsque vous acceptez les cookies de mesure
                        d'audience, Google Analytics peut également
                        collecter des données relatives à votre
                        navigation, notamment les pages consultées,
                        les interactions avec le site ainsi que
                        certaines informations techniques relatives
                        à votre appareil et à votre navigateur.
                    </p>
                    <p>
                        Ces données sont utilisées uniquement à des
                        fins de mesure d'audience et ne sont collectées
                        qu'après votre consentement.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>3. Finalités et bases légales du traitement</h2>

                    <p>
                        Les données transmises via le formulaire de contact
                        sont utilisées afin de :
                    </p>
                    <ul>
                        <li>Répondre aux demandes et questions des utilisateurs ;</li>
                        <li>Traiter les propositions d'ajout ou de modification de lieux ;</li>
                        <li>Étudier les signalements transmis concernant les informations du site.</li>
                    </ul>
                    <p>
                        Ce traitement repose sur l'intérêt légitime de l'éditeur
                        à assurer le fonctionnement du site et à répondre aux
                        sollicitations des utilisateurs.
                    </p>

                    <p>
                        Les données collectées par Google Analytics sont utilisées
                        uniquement pour mesurer et analyser la fréquentation
                        du site, comprendre les habitudes de navigation et
                        améliorer son fonctionnement et son contenu.
                    </p>
                    <p>
                        Ce traitement repose sur le consentement de l'utilisateur.
                        Les données de mesure d'audience ne sont collectées
                        qu'après acceptation de cette finalité dans le bandeau
                        de gestion des cookies. L'utilisateur peut retirer son
                        consentement à tout moment depuis le lien
                        « Gestion des cookies » présent sur le site.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>4. Destinataires des données</h2>

                    <p>
                        Les données collectées sont destinées à l'éditeur
                        du site et peuvent être transmises aux prestataires
                        techniques nécessaires à son fonctionnement :
                    </p>

                    <ul>
                        <li>
                            <strong>o2switch :</strong> hébergement du site
                            et de son API ;
                        </li>
                        <li>
                            <strong>Resend :</strong> service utilisé pour
                            l'envoi des e-mails transmis via le formulaire
                            de contact ;
                        </li>
                        <li>
                            <strong>Google Analytics :</strong> service de
                            mesure d'audience utilisé pour analyser la
                            fréquentation du site, uniquement lorsque
                            l'utilisateur a donné son consentement.
                        </li>
                    </ul>

                    <p>
                        Ces prestataires traitent les données dans le cadre
                        des services qu'ils fournissent. L'éditeur du site
                        ne vend ni ne loue les données personnelles des
                        utilisateurs à des tiers.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>5. Transferts de données hors de l'Union européenne</h2>

                    <p>
                        Certains prestataires techniques utilisés par le site
                        peuvent être amenés à traiter ou à transférer des
                        données personnelles en dehors de l'Union européenne.
                    </p>

                    <p>
                        C'est notamment susceptible d'être le cas de Resend,
                        utilisé pour l'envoi des e-mails du formulaire de
                        contact, ainsi que de Google, dans le cadre du service
                        Google Analytics.
                    </p>

                    <p>
                        Lorsque de tels transferts ont lieu, les prestataires
                        concernés doivent mettre en œuvre les garanties
                        prévues par la réglementation applicable, notamment
                        une décision d'adéquation ou des clauses contractuelles
                        types adoptées par la Commission européenne, le cas
                        échéant.
                    </p>

                    <p>
                        Pour en savoir plus sur les pratiques de ces
                        prestataires en matière de protection des données,
                        vous pouvez consulter leurs politiques respectives :
                    </p>

                    <ul>
                        <li>
                            <a
                                href="https://resend.com/legal/privacy-policy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Politique de confidentialité de Resend
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Politique de confidentialité de Google
                            </a>
                        </li>
                    </ul>
                </section>

                <section className="legal-page__section">
                    <h2>6. Services tiers et contenus externes</h2>

                    <p>
                        Le site utilise les services d'OpenStreetMap pour
                        afficher les cartes et les informations
                        géographiques.
                    </p>

                    <p>
                        Le chargement des cartes nécessite des échanges
                        avec les serveurs d'OpenStreetMap. À cette occasion,
                        certaines données techniques, telles que votre
                        adresse IP et des informations relatives à votre
                        navigateur, peuvent être transmises au fournisseur
                        afin de permettre l'affichage des cartes.
                    </p>

                    <p>
                        Pour en savoir plus sur la gestion des données et
                        les conditions d'utilisation des cartes, vous pouvez
                        consulter :
                    </p>

                    <ul>
                        <li>
                            <a
                                href="https://osmfoundation.org/wiki/Privacy_Policy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                La politique de confidentialité d'OpenStreetMap
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://operations.osmfoundation.org/policies/tiles/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                La politique d'utilisation des tuiles OpenStreetMap
                            </a>
                        </li>
                    </ul>
                </section>

                <section className="legal-page__section">
                    <h2>7. Cookies et mesure d'audience</h2>

                    <p>
                        Le site utilise des cookies et des mécanismes de
                        stockage local nécessaires à son fonctionnement,
                        notamment pour mémoriser les choix de l'utilisateur
                        concernant les cookies.
                    </p>

                    <p>
                        Le site utilise également Google Analytics 4,
                        un service de mesure d'audience fourni par Google,
                        afin d'analyser sa fréquentation et son utilisation.
                    </p>

                    <p>
                        Google Analytics est activé uniquement après
                        acceptation des cookies de mesure d'audience par
                        l'utilisateur. En cas de refus, aucun suivi
                        statistique via Google Analytics n'est déclenché.
                    </p>

                    <p>
                        Les données collectées peuvent notamment concerner
                        les pages consultées, les interactions avec le site,
                        la durée de navigation et certaines informations
                        techniques relatives au navigateur et à l'appareil
                        utilisé.
                    </p>

                    <p>
                        Les durées de conservation configurées dans Google
                        Analytics sont les suivantes :
                    </p>

                    <ul>
                        <li>
                            Données d'événement : 2 mois ;
                        </li>
                        <li>
                            Données utilisateur : 14 mois.
                        </li>
                    </ul>

                    <p>
                        Ces durées correspondent aux paramètres de
                        conservation configurés dans Google Analytics.
                        Elles ne signifient pas nécessairement que toutes
                        les données traitées par Google sont supprimées
                        selon ces mêmes délais.
                    </p>

                    <p>
                        L'utilisateur peut accepter, refuser ou
                        personnaliser les cookies lors de sa première
                        visite. Il peut également modifier ou retirer
                        son consentement à tout moment depuis le lien
                        « Gestion des cookies » présent sur le site.
                    </p>

                    <p>
                        Pour en savoir plus sur la manière dont Google
                        traite les données, vous pouvez consulter sa{" "}
                        <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            politique de confidentialité
                        </a>.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>8. Durée de conservation des données</h2>

                    <p>
                        Les données transmises via le formulaire de contact
                        sont conservées pendant la durée nécessaire au
                        traitement de la demande et à son suivi.
                    </p>

                    <p>
                        Elles peuvent être conservées au-delà de cette
                        période lorsque cela est nécessaire pour assurer
                        le suivi d'un échange ou répondre à une obligation
                        légale.
                    </p>

                    <p>
                        Les données de mesure d'audience collectées par
                        Google Analytics sont soumises aux durées de
                        conservation indiquées dans la section 7 de la
                        présente politique.
                    </p>

                    <p>
                        Les prestataires techniques peuvent appliquer
                        leurs propres durées de conservation aux données
                        qu'ils traitent dans le cadre de leurs services.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>9. Sécurité</h2>
                    <p>
                        Des mesures techniques et organisationnelles
                        sont mises en œuvre afin de protéger les
                        données transmises contre les accès non
                        autorisés, la perte, l'altération ou la
                        divulgation.
                    </p>
                    <p>
                        Les échanges avec le site sont protégés par
                        une connexion HTTPS.
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>10. Droits des utilisateurs</h2>

                    <p>
                        Conformément à la réglementation applicable en matière
                        de protection des données personnelles, vous disposez
                        des droits suivants :
                    </p>

                    <ul>
                        <li>Un droit d'accès à vos données personnelles ;</li>
                        <li>Un droit de rectification des données inexactes ;</li>
                        <li>Un droit à l'effacement de vos données ;</li>
                        <li>Un droit à la limitation du traitement ;</li>
                        <li>Un droit d'opposition au traitement lorsque celui-ci repose sur l'intérêt légitime ;</li>
                        <li>Un droit de retirer votre consentement à tout moment lorsque le traitement repose sur celui-ci.</li>
                    </ul>

                    <p>
                        Pour exercer vos droits concernant les données traitées
                        par l'éditeur du site, vous pouvez adresser votre demande
                        à l'adresse suivante :{" "}
                        <a href="mailto:contact@girondogs.fr">
                            contact@girondogs.fr
                        </a>.
                    </p>

                    <p>
                        Concernant les données collectées par Google Analytics,
                        vous pouvez également retirer votre consentement depuis
                        le lien « Gestion des cookies » présent sur le site.
                    </p>

                    <p>
                        Si vous estimez, après nous avoir contactés, que vos
                        droits ne sont pas respectés, vous pouvez adresser
                        une réclamation à la Commission nationale de
                        l'informatique et des libertés (CNIL).
                    </p>

                    <p>
                        <a
                            href="https://www.cnil.fr/fr/plaintes"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Déposer une plainte auprès de la CNIL
                        </a>
                    </p>
                </section>

                <section className="legal-page__section">
                    <h2>11. Modification de la politique de confidentialité</h2>

                    <p>
                        La présente politique de confidentialité peut être
                        modifiée à tout moment afin de tenir compte des
                        évolutions du site, des services utilisés ou de la
                        réglementation applicable.
                    </p>

                    <p>
                        Toute modification sera publiée sur cette page,
                        avec une mise à jour de la date de dernière
                        modification.
                    </p>
                </section>
                <p className="legal-page__updated">
                    Dernière mise à jour : 30 novembre 2026
                </p>
            </main>
        </>
    );
}

export default PrivacyPolicyPage;
