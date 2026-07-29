<template>
    <nav>
        <router-link to="/" class="navElement">Home</router-link>
        <router-link to="/news" class="navElement">News</router-link>
        <router-link to="/about" class="navElement">About</router-link>
        
        <router-link to="/list" class="navElement" v-if="authenticated">Game List</router-link>
        <router-link to="/login" class="navElement" v-if="!authenticated">Login</router-link>
        <router-link to="/login" class="navElement" v-if="authenticated" v-on:click="setAuthenticated()">Logout</router-link>
    </nav>
  <router-view @authenticate="setAuthenticated()"/>
</template>

<script>
export default {
  data() {
    return {
      authenticated: false
    }
  },
  methods: {
    setAuthenticated: function() {
      this.authenticated = !this.authenticated;
    }
  }
}
</script>
