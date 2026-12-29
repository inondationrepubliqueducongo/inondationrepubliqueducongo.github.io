const mapsByTerritory = {
    brazzaville: [
        "Image1.png",
        "Image2.png",
        "Image3.png",
        "Image6.png",
        "Image7.png",
        "Image8.png",
        "Image9.png",
        "Image10.png",
        "Image11.png",
        "Image12.png",
        "Image13.png",
        "Image16.png",
        "Image17.png",
        "Image18.png",
        "Image19.png",
        "50.png",
        "51.png"
    ],

    congo: [
        "22_FR.webp",
        "33_FR.webp",
        "44_FR.webp",
        "55_FR.webp",
        "66_FR.webp",
        "111_FR.webp"
    ]
};

export default {
    name: 'StaticMaps',

    props: {
        territory: {
            type: String,
            default: "brazzaville"
        }
    },

    computed: {
        maps() {
            return mapsByTerritory[this.territory.toLowerCase()]
                || mapsByTerritory.brazzaville;
        },

        title() {
            return this.territory.toLowerCase() === "congo"
                ? "Cartes thématiques de la République du Congo"
                : "Cartes thématiques de Brazzaville";
        }
    },

    template: `
        <div class="container-fluid py-4">

            <h2 class="text-center mb-4">
                {{ title }}
            </h2>

            <div class="row g-4">

                <div
                    v-for="(map, index) in maps"
                    :key="map"
                    class="col-12 col-md-6 col-lg-4"
                >

                    <div class="card h-100 shadow-sm">

                        <a
                            :href="'assets/cartes/' + map"
                            target="_blank"
                            rel="noopener"
                        >
                            <img
                                :src="'assets/cartes/' + map"
                                :alt="'Carte thématique ' + (index + 1)"
                                class="card-img-top"
                                loading="lazy"
                                style="height:350px; object-fit:contain; background:white; padding:10px;"
                            >
                        </a>

                        <div class="card-body text-center">

                            <a
                                :href="'assets/cartes/' + map"
                                target="_blank"
                                rel="noopener"
                                class="btn btn-primary m-1"
                            >
                                Agrandir
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    `
}
