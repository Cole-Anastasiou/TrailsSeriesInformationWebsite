<template>
    <v-container>
        <v-row>
            <v-col>
                <h1>About this Website</h1>
                
                <p>This website provides information about the Trails series.</p>

                <p>
                    Please use the navigation at the top of the screen to view news relating 
                    to the Trails series and, if you are logged in, a list of games in the Trails series.
                </p>

                <br>

                <h2>Welcome {{ firstName }} {{ lastName }}</h2>

                <br>

                <p>Please enter your name</p>
                <br>

                <v-text-field class="mx-auto" max-width="400" label="First Name" v-model="firstName" maxlength="25"></v-text-field>

                <v-text-field class="mx-auto" max-width="400" label="Last Name" v-model="lastName" maxlength="25"></v-text-field>

                <br>

                <p>Please select an image</p>

                <br>

                <input type="radio" name="arc" id="sky" v-model="arc" value="sky">
                <label for="sky">Sky</label>

                <input type="radio" name="arc" id="crossbell" v-model="arc" value="crossbell">
                <label for="crossbell">Crossbell</label>

                <input type="radio" name="arc" id="cold_steel" v-model="arc" value="coldSteel">
                <label for="cold_steel">Cold Steel</label>

                <input type="radio" name="arc" id="calvard" v-model="arc" value="calvard">
                <label for="calvard">Calvard</label>

                <br>
                <br>

                <img src="../assets/sky.jpg" alt="Sky arc image" v-if="arc == 'sky'">
                <img src="../assets/crossbell.jpg" alt="Crossbell arc image" v-if="arc == 'crossbell'">
                <img src="../assets/cold_steel.jpg" alt="Cold Steel arc image" v-if="arc == 'coldSteel'">
                <img src="../assets/calvard.jpg" alt="Calvard arc image" v-if="arc == 'calvard'">
            </v-col>
        </v-row>
    </v-container>
</template>
<script>
export default {
    data() {
        return {
            firstName: "",
            lastName: "",
            arc: ""
        }
    }
}
</script>