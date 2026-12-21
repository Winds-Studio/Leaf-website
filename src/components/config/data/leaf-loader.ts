import type { ConfigRoot } from "@/components/config/config-viewer"

const config = {
  "maven-central-mirrors": {
    default: ["https://maven-central.storage-download.googleapis.com/maven2/"],
  },
  "download-retries": {
    default: 2,
  },
  "auto-update": {
    enabled: {
      default: false,
    },
    channel: {
      default: "stable",
    },
  },
} as const satisfies ConfigRoot
export default config
