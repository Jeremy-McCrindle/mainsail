<template>
    <div>
        <v-card v-if="isMobile" class="pa-4">
            <p class="mb-4">{{ $t('Discover.PhoneHint') }}</p>
            <v-btn color="primary" :href="standaloneUrl" target="_blank" rel="noopener">
                <v-icon left>{{ mdiOpenInNew }}</v-icon>
                {{ $t('Discover.OpenDiscover') }}
            </v-btn>
        </v-card>
        <iframe
            v-else
            class="discover-frame"
            :style="frameStyle"
            :src="embedUrl"
            :sandbox="sandbox"
            :title="$t('Router.Discover')"
            referrerpolicy="no-referrer" />
    </div>
</template>

<script lang="ts">
import { Component, Mixins } from 'vue-property-decorator'
import { mdiOpenInNew } from '@mdi/js'
import BaseMixin from '@/components/mixins/base'
import { DISCOVER_FRAME_SANDBOX, discoverUrl } from '@/fork/discover'
import { topbarHeight } from '@/store/variables'

// The page container's padding on tablet and desktop (px-sm-6, py-sm-6), which the frame
// covers: Discover draws its own padding when embedded.
const CONTAINER_PADDING = 24

@Component
export default class DiscoverPage extends Mixins(BaseMixin) {
    mdiOpenInNew = mdiOpenInNew
    sandbox = DISCOVER_FRAME_SANDBOX

    get embedUrl(): string {
        return discoverUrl(window.location, true)
    }

    get standaloneUrl(): string {
        return discoverUrl(window.location)
    }

    get frameStyle(): Record<string, string> {
        return {
            margin: `-${CONTAINER_PADDING}px`,
            width: `calc(100% + ${2 * CONTAINER_PADDING}px)`,
            height: `calc(100vh - ${topbarHeight}px)`,
        }
    }
}
</script>

<style scoped>
.discover-frame {
    display: block;
    border: 0;
}
</style>
