<script setup>
import { ref, computed } from 'vue'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'
import rawDevices from '../data/devices.yaml?raw'

const { locale, t } = useI18n()
const devices = computed(() => yaml.parse(rawDevices))

const activeSecondaryId = ref(null)

const toggleSecondary = (id) => {
  if (activeSecondaryId.value === id) {
    activeSecondaryId.value = null
  } else {
    activeSecondaryId.value = id
  }
}
</script>

<template>
  <div class="container">
    <h1>{{ t('devices.title') }}</h1>
    <p class="devices-subtitle">{{ t('devices.subtitle') }}</p>

    <!-- Desk Setup Hero -->
    <!-- Commented out cuz i need a better picture -->

    <!--
    <div v-if="devices.deskSetup" class="desk-setup-section">
      <img :src="devices.deskSetup.image" :alt="devices.deskSetup.caption[locale === 'br' ? 'pt' : 'en']" class="desk-setup-img" />
      <p class="desk-setup-caption">{{ devices.deskSetup.caption[locale === 'br' ? 'pt' : 'en'] }}</p>
    </div>
    -->
    <!-- Main Devices Rows -->
    <div class="devices-rows">
      <div v-for="device in devices.main" :key="device.id" class="device-row-card">
        <div class="device-row-image-wrapper">
          <img :src="device.image" :alt="device.name" class="device-row-image" />
        </div>
        <div class="device-row-info">
          <h2 class="device-name">{{ device.name }}</h2>
          <table class="device-specs">
            <tbody>
              <tr v-for="(val, key) in device.specs" :key="key">
                <td class="spec-key">{{ key }}</td>
                <td class="spec-value">{{ val }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Secondary Devices Accordion List -->
    <div v-if="devices.secondary && devices.secondary.length" class="secondary-devices-section">
      <h2 class="secondary-title">{{ t('devices.secondaryTitle') }}</h2>
      <div class="secondary-list">
        <div 
          v-for="device in devices.secondary" 
          :key="device.id" 
          class="secondary-device-item"
          :class="{ active: activeSecondaryId === device.id }"
          @click="toggleSecondary(device.id)"
        >
          <div class="secondary-header">
            <span class="secondary-name"><i class="fa-solid fa-microchip"></i> {{ device.name }}</span>
            <i class="fa-solid" :class="activeSecondaryId === device.id ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
          </div>
          <div v-if="activeSecondaryId === device.id" class="secondary-details" @click.stop>
            <div class="secondary-details-inner">
              <img v-if="device.image" :src="device.image" :alt="device.name" class="secondary-device-img" />
              <table class="device-specs">
                <tbody>
                  <tr v-for="(val, key) in device.specs" :key="key">
                    <td class="spec-key">{{ key }}</td>
                    <td class="spec-value">{{ val }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
