<template>
    <ion-card class="stats-card">
        <ion-card-content class="stats-card-content">
            <ion-grid>
                <ion-row>
                    <ion-col class="ion-text-center stats-col">
                        <p class="stats-label">Total Coins</p>
                        <h3 class="stats-value">{{ coinsNum }}</h3>
                    </ion-col>
                    <ion-col class="ion-text-center stats-col">
                        <p class="stats-label">Last Updated</p>
                        <h3 class="stats-value">{{ lastUpdated }}</h3>
                    </ion-col>
                </ion-row>
            </ion-grid>
        </ion-card-content>
    </ion-card>
</template>

<script setup lang="ts">
defineProps<{
    coinsNum: number;
    lastUpdated: string;
}>();

</script>

<style scoped>
.stats-card {
  margin: 0;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  background: #ffffff;
}

.stats-card-content {
  padding: 12px 16px;
}

.stats-col:first-child {
  border-right: 1px solid #edf2f7;
}

.stats-label {
  font-size: 11px;
  color: #718096;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin: 0 0 2px 0;
}

.stats-value {
  font-size: 16px;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}
</style>
