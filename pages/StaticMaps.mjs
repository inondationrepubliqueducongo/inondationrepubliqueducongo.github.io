export default {
    name: 'StaticMaps',

    data() {
        return {
            maps: [
                "111_FR.webp",
                "22_FR.webp",
                "33_FR.webp",
                "44_FR.webp",
                "55_FR.webp",
                "66_FR.webp",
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
            ]
        }
    },

    template: `
        <div class="container-fluid py-4">

            <h2 class="text-center mb-4">
                Cartes thématiques de la République du Congo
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

                            <a
                                :href="'assets/cartes/' + map"
                                download
                                class="btn btn-outline-primary m-1"
                            >
                                Télécharger
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    `
}
