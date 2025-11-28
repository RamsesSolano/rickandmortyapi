<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import MessageListItem from '@/components/MessageListItem.vue';

import { getMessages, Message } from '@/data/messages';
import { onMounted, ref } from 'vue';


import { getCharacters } from '@/providers/character';
console.log('fetching characters from API');

const characters = ref(null);
const loading = ref<any>(null);
const error = ref<any>(null);

onMounted(async () => {
  loading.value = true;
  try {
    const data = await getCharacters();
    console.log('data de personajes');
    console.log(data);
    characters.value = data;
  } catch (e) {
    error.value = e;
  } finally {
    loading.value = false;
  }

  console.log('characters data from API');
  console.log(characters.value);
});



/*
const infoCharacters = await getCharacters();
console.log('info de personajes de rick y morty' );
console.log(infoCharacters);

const characters = infoCharacters.results;
console.log('personajes de rick y morty' );
console.log(characters);
*/
const messages = ref<Message[]>(getMessages());

console.log('mensajes de prueba');
console.log(messages.value);

const refresh = (ev: CustomEvent) => {
  setTimeout(() => {
    ev.detail.complete();
  }, 3000);
};
</script>

<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Inbox</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-refresher slot="fixed" @ionRefresh="refresh($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Rick and Morty </ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-list>
        <MessageListItem v-for="message in characters?.results" :key="message.id" :message="message" />
      </ion-list>
    </ion-content>
  </ion-page>
</template>
