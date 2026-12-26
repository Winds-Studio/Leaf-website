import type { ConfigRoot } from "@/components/config/config-viewer"

const config = {
  "config-version": {
    default: "3.1",
    noDesc: true,
  },
  performance: {
    "entity-wake-up-duration-ratio-standard-deviation": {
      default: 0.2,
    },
    "load-chunks": {
      "to-spawn-phantoms": {
        default: false,
      },
      "to-activate-climbing-entities": {
        default: false,
      },
    },
    "max-projectile-chunk-loads": {
      "per-tick": {
        default: 10,
      },
      "per-projectile": {
        max: {
          default: 10,
        },
        "reset-movement-after-reach-limit": {
          default: false,
        },
        "remove-from-world-after-reach-limit": {
          default: false,
        },
      },
    },
    "reduced-intervals": {
      "check-stuck-in-wall": {
        default: 10,
      },
      "villager-item-repickup": {
        default: 100,
      },
    },
    "save-fireworks": {
      default: true,
    },
    "use-optimized-sheep-offspring-color": {
      default: true,
    },
  },
  fixes: {
    "gameplay-fixes": {
      "broadcast-crit-animations-as-the-entity-being-critted": {
        default: false,
      },
      "mc-238526": {
        default: false,
      },
      "mc-121706": {
        default: false,
      },
    },
  },
  "gameplay-mechanisms": {
    "entities-can-random-stroll-into-non-ticking-chunks": {
      default: true,
    },
    "hide-flames-on-entities-with-fire-resistance": {
      default: false,
    },
    "try-respawn-ender-dragon-after-end-crystal-place": {
      default: true,
    },
  },
} as const satisfies ConfigRoot
export default config
