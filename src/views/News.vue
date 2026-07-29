<template>
    <h1>Trails Series News</h1>
    <v-container>
        <v-row>
            <v-col>
                <form>
                    <v-text-field class="mx-auto" max-width="700" label="Title" v-model="titleInput"></v-text-field>
                    <v-text-field class="mx-auto" max-width="700" label="Date (dd-mm-yyyy)" v-model="dateInput"></v-text-field>
                    <v-text-field class="mx-auto" max-width="700" label="Content" v-model="contentInput"></v-text-field>
                        
                    <br>

                    <input type="radio" name="categoryInput" id="all" v-model="categoryInput" value="All">
                    <label for="all">All</label>

                    <input type="radio" name="categoryInput" id="sky" v-model="categoryInput" value="Sky">
                    <label for="sky">Sky</label>

                    <input type="radio" name="categoryInput" id="crossbell" v-model="categoryInput" value="Crossbell">
                    <label for="crossbell">Crossbell</label>

                    <input type="radio" name="categoryInput" id="coldSteel" v-model="categoryInput" value="Cold Steel">
                    <label for="coldSteel">Cold Steel</label>

                    <input type="radio" name="categoryInput" id="calvard" v-model="categoryInput" value="Calvard">
                    <label for="calvard">Calvard</label>
                </form>

                <br>
                <hr>
                <br>

                <ul>
                    <li v-for="i in getItems">
                        <v-card
                            class="mx-auto"
                            max-width="700"
                            :subtitle="`${i.category}, ${i.date}`"
                            :title="i.title"
                            :text="i.content"
                            elevation="6"
                        ></v-card>
                        <br>
                    </li>
                </ul>

                <paginate 
                v-model="currentPage"
                :page-count="pageCount"
                :page-range="3"
                :margin-pages="1"
                :click-handler="paginationCallback"
                :prev-text="'Prev Page'"
                :next-text="'Next Page'"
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
            titleInput: "",
            dateInput: "",
            contentInput: "",
            categoryInput: "All"
            
        }
    },
    methods: {
        paginationCallback: function(pageNum) {
            this.currentPage = Number(pageNum);
        }
    },
    computed: {
        filteredItems: function() {
            return this.data.filter(item =>
                item.title.toLowerCase().match((this.titleInput.toLowerCase())) &&
                item.date.match((this.dateInput)) &&
                item.content.toLowerCase().match((this.contentInput.toLowerCase())) &&
                (this.categoryInput == "All" || item.category.match((this.categoryInput)))
                
            );
        },
		getItems: function() {
			let current = this.currentPage * 2;
			let start = current - 2;
			return this.filteredItems.slice(start, current);
		},
        pageCount: function() {
            return Math.ceil(this.filteredItems.length / 2)
        }
    },
    mounted() {
        var self = this;

        var url = "./news.json";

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