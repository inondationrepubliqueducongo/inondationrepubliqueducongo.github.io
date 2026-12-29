export default {
    name: 'StaticMaps',

    data() {
        return {
            maps: [
                {
                    title: "Carte des zones inondables",
                    image: "assets/cartes/inondations.png"
                },
                {
                    title: "Carte du réseau hydrographique",
                    image: "assets/cartes/hydrographie.png"
                },
                {
                    title: "Carte du relief",
                    image: "assets/cartes/relief.png"
                }
            ]
        }
    },

    template: `
        <div class="container-fluid py-4">
            <h2 class="text-center mb-4">
                Cartes thématiques
            </h2>

            <div class="row g-4">
                <div
                    v-for="map in maps"
                    :key="map.image"
                    class="col-md-6 col-lg-4"
                >
                    <div class="card h-100 shadow-sm">

                        <a :href="map.image" target="_blank" rel="noopener">
                            <img
                                :src="map.image"
                                :alt="map.title"
                                class="card-img-top"
                                style="height:300px; object-fit:contain;"
                            >
                        </a>

                        <div class="card-body text-center">
                            <h5>{{ map.title }}</h5>

                            <a
                                :href="map.image"
                                target="_blank"
                                rel="noopener"
                                class="btn btn-primary m-1"
                            >
                                Agrandir
                            </a>

                            <a
                                :href="map.image"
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
