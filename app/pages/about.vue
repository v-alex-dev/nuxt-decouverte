
<template>
  <div>
    <my-button :label="120" @limit="handleLimit" />
    <div v-if="finished">c'est fini</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const finished = ref(false);
function handleLimit() {
  finished.value = true;
}
</script>


