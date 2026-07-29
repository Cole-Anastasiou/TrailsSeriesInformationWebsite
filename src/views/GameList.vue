<template>
    <v-container>
        <v-row>
            <v-col>
                <h1>Game List</h1>
                <v-card
                    v-for="i in getItems"
                    class="mx-auto"
                    max-width="300"
                    max-height="500"
                    :subtitle="i.arc"
                    :title="i.title"
                    elevation="6">
                    <v-card-text><v-img :src="`./${i.image}`" :alt="i.image" class="gameImage"></v-img></v-card-text>
                </v-card>
                        
                <br>

                <paginate 
                v-model="currentPage"
                :page-count="pageCount"
                :page-range="2"
                :margin-pages="1"
                :click-handler="paginationCallback"
                :prev-text="'<'"
                :next-text="'>'"
                :container-class="'pagination'"
                :page-class="'page-item'"
                :active-class="'currentPage'">
                </paginate>
            </v-col>
        </v-row>
    </v-container>
</template>
<script>
import VuejsPaginateNext from 'vuejs-paginate-next'

export default {
    components: {
        paginate: VuejsPaginateNext
    },
    data() {
        return {
            data: [],
            error: "",
            paginate: ["data"],
            currentPage: 1,
        }
    },
    methods: {
        paginationCallback: function(pageNum) {
            this.currentPage = Number(pageNum);
        }
    },
    computed: {
		getItems: function() {
			let current = this.currentPage * 1;
			let start = current - 1;
			return this.data.slice(start, current);
		},
        pageCount: function() {
            return Math.ceil(this.data.length / 1)
        },
        getImageLink: function(filename) {
            debugger;
            console.log(toString(filename))
            return new URL(`../assets/` + filename)
        }
    },
    mounted() {
        var self = this;

        var url = "./games.json";

        fetch(url)
        .then(response => {
            return response.json();
        })
        .then(data => {
            self.data = data;
        })
        .catch(error => {
            self.error = error;
        });
    }
}
</script>