<template>
    <v-container>
        <v-row>
            <v-col>
                <h1>Login</h1>
                
                <p>Please enter your account details below</p>

                <br>

                <v-form ref="form" v-model="valid">
                    <v-text-field
                    class="mx-auto"
                    max-width="700"
                    label="Username"
                    v-model="username"
                    :rules="usernameRules">
                    </v-text-field>

                    <br>

                    <v-text-field
                    class="mx-auto"
                    max-width="700"
                    label="Password"
                    type="password"
                    v-model="password"
                    :rules="passwordRules">
                    </v-text-field>

                    <br>

                    <v-btn
                    color="success"
                    @click="attemptLogin()"
                    width="400"
                    height="50"
                    variant="elevated">
                        Login
                    </v-btn>
                </v-form>

                <p>{{ errorMessage }}</p>
            </v-col>
        </v-row>
    </v-container>
</template>
<script>
export default {
    data() {
        return {
            username: "",
            password: "",
            errorMessage: "",
            valid: true,
            usernameRules: [
                v => !!v || "Username is required",
                v => (v && v.length <= 12) || "Username must be 12 characters or less"
            ],
            passwordRules: [
                v => !!v || "Password is required",
                v => (v && v.length >= 8) || "Password must be 8 characters or longer"
            ]
        }
    },
    methods: {
        attemptLogin: function() {
            if (this.$refs.form.validate()) {
                var self = this;

                fetch("./users.json")
                .then(response => {
                    return response.json();
                })
                .then(data => {
                    var foundUser = false;
                    for (let i in data)
                    {
                        if (data[i].username == this.username && data[i].password == this.password)
                        {
                            foundUser = true;
                            break;
                        }
                    }
                    if (foundUser == false) {
                        self.errorMessage = "Username or password is incorrect";
                    }
                    else {
                        this.$emit("authenticate")
                        this.$router.replace({name: "Home"})
                    }
                })
                .catch(error => {
                    self.errorMessage = error;
                })
            }
        }
    },

}
</script>