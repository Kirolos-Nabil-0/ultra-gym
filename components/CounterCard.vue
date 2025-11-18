<template>
  <v-card class="mx-auto" max-width="400">
    <v-card-title class="text-h5">
      Counter Example
    </v-card-title>

    <v-card-text>
      <div class="text-h3 text-center my-4">
        {{ counterStore.count }}
      </div>

      <div class="text-body-1 text-center text-grey">
        Double: {{ counterStore.doubleCount }}
      </div>
    </v-card-text>

    <v-card-actions class="justify-center pb-4">
      <v-btn
        color="error"
        prepend-icon="mdi-minus"
        @click="counterStore.decrement"
      >
        Decrement
      </v-btn>

      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        @click="counterStore.increment"
      >
        Increment
      </v-btn>

      <v-btn
        color="secondary"
        prepend-icon="mdi-refresh"
        @click="counterStore.reset"
      >
        Reset
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { useCounterStore } from '~/stores/counter'

const counterStore = useCounterStore()
</script>
