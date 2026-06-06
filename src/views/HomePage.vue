<template>
    <ion-page>
        <ion-header>
            <ion-toolbar class="crypto-header-toolbar">
                <ion-title class="crypto-header-title">
                    Crypto
                </ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content :fullscreen="true" class="crypto-content">
            <div class="crypto-container">
                <div class="actions-wrapper">
                    <ion-button @click="fetchTickers" :disabled="isLoading" class="refresh-btn">
                        <ion-icon slot="start" :icon="refresh"></ion-icon>
                        {{ isLoading ? 'Loading...' : 'Refresh' }}
                    </ion-button>
                </div>
            </div>

            <CryptoStats
                v-if="stats && !error"
                :coinsNum="stats.coinsNum"
                :lastUpdated="stats.lastUpdated"
            />
            <div class="search-wrapper">
                <ion-searchbar v-model="searchQuery" placeholder="Search" class="crypto-searchbar"/>
            </div>
            
            <div v-if="error" class="error-container">
                <ion-text color="danger"><p class="error-message">{{ error }}</p></ion-text>
                <ion-button @click="fetchTickers" color="danger" class="retry-button">Try again</ion-button>
            </div>

            <div v-else class="list-wrapper">
                <div v-if="isLoading" class="loading-container">
                    <ion-spinner name="crescent" class="loading-spinner"/>
                    <ion-text color="medium"><p class="loading-text">Loading coin data...</p></ion-text>
                </div>

                <div v-else-if="filteredCoins.length === 0" class="empty-container">
                    <ion-text color="medium"><p class="empty-text">No coins found</p></ion-text>
                </div>
                <ion-list v-else class="crypto-list-container">
                    <CryptoCard
                        v-for="coin in filteredCoins"
                        :key="coin.id"
                        :rank="coin.rank"
                        :name="coin.name"
                        :symbol="coin.symbol"
                        :priceUsd="coin.price_usd"
                    />
                </ion-list>
            </div>

        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton, 
  IonIcon, 
  IonSearchbar, 
  IonText, 
  IonList, 
  IonSpinner 
} from '@ionic/vue';
import { refresh } from 'ionicons/icons';
import CryptoCard from '@/components/CryptoCard.vue';
import CryptoStats from '@/components/CryptoStats.vue';
import {CoinTicker, fetchCryptoTickers} from '@/services/cryptoServices';

interface StatsInfo {
    coinsNum: number;
    lastUpdated: string;
}

const coins = ref<CoinTicker[]>([]);
const stats = ref<StatsInfo|null>(null);
const isLoading = ref(false);
const error = ref<string|null>(null);
const searchQuery = ref<string>('');

const fetchTickers = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        const result = await fetchCryptoTickers();
        if(result && result.data){
            coins.value = result.data;
            if(result.info) {
                const date = result.info.time ? new Date(result.info.time * 1000).toLocaleTimeString() : new Date().toLocaleTimeString();
                stats.value = {
                    coinsNum: result.info.coins_num || 0,
                    lastUpdated: date
                }
            }
        }else{
            throw new Error('data invalid format')
        }
    } catch(err: any) {
        error.value = err.message || 'Terjadi kesalahan'
    } finally {
        isLoading.value = false;
    }
}

const filteredCoins = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();
    if(!query) return coins.value;
    return coins.value.filter((coin: CoinTicker) => {
        return coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query);
    });
});

onMounted(() => {
    fetchTickers();
})

</script>

<style scoped>
.crypto-header-toolbar {
  --background: #1a1a1a;
  --color: #ffffff;
  --border-style: none;
  text-align: center;
  padding: 8px 0;
}

.crypto-header-title {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.crypto-content {
  --background: #f7f9fc;
}

.crypto-container {
  max-width: 540px;
  margin: 0 auto;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.actions-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 4px;
}

.refresh-btn {
  --background: #2b6cb0;
  --background-hover: #2c5282;
  --background-activated: #1a365d;
  --color: #ffffff;
  --border-radius: 8px;
  --box-shadow: 0 4px 6px -1px rgba(43, 108, 176, 0.2), 0 2px 4px -1px rgba(43, 108, 176, 0.1);
  --padding-start: 28px;
  --padding-end: 28px;
  --padding-top: 12px;
  --padding-bottom: 12px;
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.search-wrapper {
  margin-bottom: 4px;
}

.crypto-searchbar {
  --background: #ffffff;
  --border-radius: 8px;
  --box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  --placeholder-color: #a0aec0;
  --color: #2d3748;
  padding: 0;
}

.list-wrapper {
  background-color: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.crypto-list-container {
  display: flex;
  flex-direction: column;
  background-color: #fef8dd;
  padding-top: 0;
  padding-bottom: 0;
}

.loading-container, .empty-container, .error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  text-align: center;
}

.loading-spinner {
  --color: #2b6cb0;
  margin-bottom: 12px;
}

.error-container {
  background: #fff5f5;
  border: 1px solid #fed7d7;
  border-radius: 16px;
}

.error-message {
  font-weight: 600;
  margin-bottom: 12px;
}

.retry-btn {
  margin: 0;
}
</style>
