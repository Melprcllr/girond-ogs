
import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteNavigation from "../../components/organisms/SiteNavigation/SiteNavigation";
import "./BaladesChienGirondePage.scss";

const PAGE_TITLE =
    "Balades avec son chien en Gironde : idées et conseils | Girond'ogs";

const PAGE_DESCRIPTION =
    "Découvrez comment trouver des lieux de balade avec votre chien en Gironde : forêts, parcs, plans d'eau, plages et conseils de vigilance avec Girond'ogs.";

function BaladesChienGirondePage() {
    useEffect(() => {
        const previousTitle = document.title;
        const descriptionTag = document.querySelector<HTMLMetaElement>(
            'meta[name="description"]',
        );
        const previousDescription = descriptionTag?.content;

        document.title = PAGE_TITLE;

        if (descriptionTag) {
            descriptionTag.content = PAGE_DESCRIPTION;
        }

        return () => {
            document.title = previousTitle;

            if (descriptionTag && previousDescription !== undefined) {
                descriptionTag.content = previousDescription;
            }
        };
    }, []);

    return (
        <main className="dog-walks-page">
            <SiteNavigation />

            <div className="dog-walks-page__container">
                <nav
                    className="dog-walks-page__breadcrumb"
                    aria-label="Fil d'Ariane"
                >
                    <Link to="/">Accueil</Link>
                    <span aria-hidden="true">/</span>
                    <span>Balades avec son chien en Gironde</span>
                </nav>

                <header className="dog-walks-page__hero">
                    <span className="dog-walks-page__eyebrow">
                        Le guide des balades canines
                    </span>

                    <h1>
                        Où se promener avec son chien en Gironde ?
                    </h1>

                    <p className="dog-walks-page__intro">
                        Forêt ombragée, parc, chemin au bord de l'eau ou
                        espace naturel : la Gironde offre de nombreux
                        paysages à découvrir avec son chien. Encore faut-il
                        trouver un lieu adapté à ses besoins et connaître
                        les précautions à prendre avant de partir.
                    </p>

                    <p>
                        Girond'ogs vous aide à repérer des lieux de promenade
                        en Gironde et à consulter leurs informations
                        pratiques pour préparer vos sorties.
                    </p>

                    <Link
                        to="/"
                        className="dog-walks-page__button"
                    >
                        Découvrir la carte des balades
                        <span aria-hidden="true">→</span>
                    </Link>
                </header>

                <section className="dog-walks-page__section">
                    <h2>
                        Trouver une balade adaptée à son chien
                    </h2>

                    <p>
                        Tous les chiens n'ont pas les mêmes besoins. Un
                        jeune chien plein d'énergie, un chien âgé ou un
                        compagnon qui doit reprendre progressivement
                        l'activité physique ne rechercheront pas forcément
                        le même type de promenade.
                    </p>

                    <p>
                        Avant de choisir votre destination, vous pouvez
                        notamment prendre en compte :
                    </p>

                    <ul className="dog-walks-page__checklist">
                        <li>
                            <strong>La durée et le terrain :</strong>{" "}
                            privilégiez un parcours compatible avec
                            l'endurance et les capacités de votre chien.
                        </li>
                        <li>
                            <strong>L'ombre :</strong> elle peut être
                            particulièrement appréciable pendant les
                            périodes chaudes.
                        </li>
                        <li>
                            <strong>La présence d'eau :</strong> un point
                            d'eau peut être utile, mais sa présence ne
                            signifie pas que la baignade est autorisée
                            ni que l'eau est sans danger.
                        </li>
                        <li>
                            <strong>La fréquentation :</strong> certains
                            chiens seront plus à l'aise dans des endroits
                            calmes, à l'écart de la foule.
                        </li>
                        <li>
                            <strong>Les règles d'accès :</strong> vérifiez
                            toujours si les chiens sont autorisés et s'ils
                            doivent être tenus en laisse.
                        </li>
                    </ul>
                </section>

                <section className="dog-walks-page__section">
                    <h2>
                        Quels types de lieux découvrir en Gironde ?
                    </h2>

                    <p>
                        La carte Girond'ogs rassemble différents types
                        d'environnements. Voici quelques pistes pour
                        choisir une promenade selon vos envies et les
                        besoins de votre chien.
                    </p>

                    <div className="dog-walks-page__environment-grid">
                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                🌳
                            </span>
                            <h3>Les forêts</h3>
                            <p>
                                Les chemins forestiers peuvent offrir des
                                promenades agréables et des zones ombragées.
                                Pensez toutefois à vérifier la présence de
                                pins et les éventuels signalements de
                                chenilles processionnaires.
                            </p>
                        </article>

                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                🌿
                            </span>
                            <h3>Les parcs et espaces verts</h3>
                            <p>
                                Ils peuvent être pratiques pour une sortie
                                de proximité. Les conditions d'accès aux
                                chiens varient selon les espaces : consultez
                                leur réglementation avant de vous y rendre.
                            </p>
                        </article>

                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                💧
                            </span>
                            <h3>Les lacs et les étangs</h3>
                            <p>
                                Les abords des plans d'eau peuvent constituer
                                un cadre agréable pour se promener. En
                                période chaude, restez particulièrement
                                attentif aux éventuels signalements de
                                cyanobactéries.
                            </p>
                        </article>

                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                🏖️
                            </span>
                            <h3>Les plages et les bords de l'eau</h3>
                            <p>
                                Une promenade près de l'eau peut être
                                appréciable, mais l'accès des chiens dépend
                                des lieux et parfois de la saison. Vérifiez
                                les règles locales avant votre départ.
                            </p>
                        </article>

                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                🌾
                            </span>
                            <h3>Les prairies et les espaces naturels</h3>
                            <p>
                                Ces environnements permettent de découvrir
                                d'autres paysages. Restez attentif aux
                                animaux présents, aux cultures et aux
                                consignes de préservation des espaces.
                            </p>
                        </article>

                        <article className="dog-walks-page__environment">
                            <span
                                className="dog-walks-page__environment-icon"
                                aria-hidden="true"
                            >
                                🍇
                            </span>
                            <h3>Les chemins au milieu des vignes</h3>
                            <p>
                                Les paysages viticoles font aussi partie
                                du territoire girondin. Respectez les
                                propriétés privées, les cultures et les
                                éventuelles restrictions d'accès.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="dog-walks-page__section dog-walks-page__section--highlight">
                    <h2>
                        Les précautions à prendre pendant une balade
                    </h2>

                    <p>
                        Un lieu agréable pour se promener peut aussi
                        présenter des risques ponctuels. Avant de partir,
                        prenez le temps de consulter les informations
                        disponibles et de rester attentif à votre
                        environnement.
                    </p>

                    <div className="dog-walks-page__vigilance">
                        <div>
                            <h3>Les chenilles processionnaires</h3>
                            <p>
                                Elles peuvent représenter un danger
                                important pour les chiens, notamment dans
                                les secteurs où des pins sont présents.
                                Évitez les zones concernées lorsqu'un
                                signalement est indiqué.
                            </p>
                        </div>

                        <div>
                            <h3>Les cyanobactéries</h3>
                            <p>
                                Ces bactéries peuvent se développer dans
                                certains plans d'eau, notamment lorsque
                                les conditions sont favorables. Ne laissez
                                pas votre chien boire ou se baigner dans
                                une eau suspecte ou faisant l'objet d'une
                                alerte.
                            </p>
                        </div>

                        <div>
                            <h3>La chaleur et le manque d'ombre</h3>
                            <p>
                                En période chaude, adaptez la durée et
                                l'horaire de la promenade. Prévoyez de
                                l'eau potable et évitez les efforts
                                importants pendant les heures les plus
                                chaudes.
                            </p>
                        </div>

                        <div>
                            <h3>La réglementation locale</h3>
                            <p>
                                Certains espaces imposent la laisse ou
                                peuvent interdire l'accès aux chiens.
                                Respectez les panneaux et les consignes
                                affichées sur place.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/alertes"
                        className="dog-walks-page__text-link"
                    >
                        Consulter les alertes et les conseils de vigilance
                        <span aria-hidden="true">→</span>
                    </Link>
                </section>

                <section className="dog-walks-page__section">
                    <h2>
                        Comment utiliser la carte Girond'ogs ?
                    </h2>

                    <p>
                        Girond'ogs est une carte dédiée aux lieux de
                        promenade avec son chien en Gironde. Elle permet
                        de découvrir des endroits, de consulter leurs
                        caractéristiques et de préparer plus facilement
                        une sortie.
                    </p>

                    <ol className="dog-walks-page__steps">
                        <li>
                            <span>1</span>
                            <div>
                                <h3>Explorez la carte</h3>
                                <p>
                                    Parcourez les lieux référencés en
                                    Gironde et repérez ceux qui se trouvent
                                    près de votre secteur.
                                </p>
                            </div>
                        </li>

                        <li>
                            <span>2</span>
                            <div>
                                <h3>Consultez les fiches des lieux</h3>
                                <p>
                                    Retrouvez les environnements, les
                                    caractéristiques, les accès et les
                                    informations pratiques disponibles.
                                </p>
                            </div>
                        </li>

                        <li>
                            <span>3</span>
                            <div>
                                <h3>Vérifiez les points de vigilance</h3>
                                <p>
                                    Prenez connaissance des risques
                                    signalés et des éventuelles règles
                                    d'accès avant de partir.
                                </p>
                            </div>
                        </li>

                        <li>
                            <span>4</span>
                            <div>
                                <h3>Participez à la carte</h3>
                                <p>
                                    Vous connaissez un lieu intéressant
                                    ou vous constatez un risque ?
                                    Vous pouvez contribuer à enrichir
                                    les informations partagées.
                                </p>
                            </div>
                        </li>
                    </ol>

                    <Link
                        to="/"
                        className="dog-walks-page__button"
                    >
                        Explorer les lieux sur la carte
                        <span aria-hidden="true">→</span>
                    </Link>
                </section>

                <section className="dog-walks-page__conclusion">
                    <h2>
                        À la recherche de votre prochaine balade ?
                    </h2>

                    <p>
                        Que vous préfériez les chemins forestiers, les
                        espaces verts ou les promenades au bord de l'eau,
                        explorez les lieux référencés sur Girond'ogs et
                        choisissez votre prochaine sortie en tenant
                        compte des besoins de votre chien.
                    </p>

                    <Link
                        to="/"
                        className="dog-walks-page__button dog-walks-page__button--light"
                    >
                        Trouver une balade en Gironde
                        <span aria-hidden="true">→</span>
                    </Link>
                </section>
            </div>
        </main>
    );
}

export default BaladesChienGirondePage;
