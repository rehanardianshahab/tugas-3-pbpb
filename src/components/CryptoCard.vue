<template>
    <ion-item class="crypto-card-item" lines="none">
        <ion-grid class="crypto-grid">
            <ion-row clas="ion-align-items-center">
                <ion-col size="3" class="rank-col">
                    <p class="col-label">Rank</p>
                    <ion-col class="col-value">{{ rank }}</ion-col>
                </ion-col>
                <ion-col size="4" class="info-col">
                    <p class="col-label">{{ name }}</p>
                    <ion-col class="col-value">{{ symbol }}</ion-col>
                </ion-col>
                <ion-col size="5" class="price-col">
                    <p class="col-label">USD</p>
                    <ion-col class="col-value">{{ formatPrice(priceUsd) }}</ion-col>
                </ion-col>
            </ion-row>
        </ion-grid>
    </ion-item>
</template>

<script setup lang="ts">

defineProps<{
    rank: number | string;
    name: string;
    symbol: string;
    priceUsd: number | string;
}>();

const formatPrice = (price: number | string): string => {
    const num = typeof price === 'string' ? parseFloat(price) : price
    if(isNaN(num)) return '0.00'
    if(num < 1) {
        return num.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6})
    }
    return num.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})
}
</script>

<style scoped>
.crypto-card-item {
  --background: #fef8dd;
  --min-height: 80px;
  border-bottom: 1px solid #e2dbbe;
  --padding-start: 16px;
  --padding-end: 16px;
  --inner-padding-end: 0px;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.crypto-card-item:active {
  --background: #f6efd0;
  transform: scale(0.99);
}

.crypto-grid {
  padding: 8px 0;
  width: 100%;
}

.rank-col {
  padding-left: 4px;
}

.col-label {
  font-size: 11px;
  color: #7d775c;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 4px 0;
  font-weight: 600;
}

.rank-value {
  font-size: 20px;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.2;
}

.symbol-value {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.2;
}

.price-value {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.2;
}
</style>
