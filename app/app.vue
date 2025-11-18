<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <v-app-bar-title>
        <v-icon icon="mdi-vuetify" size="large" class="mr-2" />
        Nuxt + Vuetify + Pinia
      </v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container>
        <v-row justify="center" class="mt-4">
          <v-col cols="12" md="8" lg="6">
            <div class="text-center mb-8">
              <h1 class="text-h3 mb-4">Welcome to Ultra Gym!</h1>
              <p class="text-h6 text-grey">
                A modern stack with Nuxt 3, Vuetify 3, and Pinia
              </p>
            </div>

            <CounterCard />

            <v-card class="mt-6">
              <v-card-title>Tech Stack</v-card-title>
              <v-card-text>
                <v-list>
                  <v-list-item prepend-icon="mdi-nuxt" title="Nuxt 3" subtitle="The Intuitive Vue Framework" />
                  <v-list-item prepend-icon="mdi-vuetify" title="Vuetify 3" subtitle="Material Design Component Framework" />
                  <v-list-item prepend-icon="mdi-state-machine" title="Pinia" subtitle="The Vue Store that you will enjoy using" />
                </v-list>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt
</script>
