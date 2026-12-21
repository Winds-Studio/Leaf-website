import type { ConfigMessages } from "@/components/config/config-viewer"
import type config from "@/components/config/data/leaf-loader"

const leafLoaderEn: ConfigMessages<typeof config> = {
  "maven-central-mirrors": {
    desc: `Maven Central mirrors used to download libraries needed for the Minecraft server, tried in order.<br>
        For servers running in the Chinese mainland region, replace the default URL with \`https://maven.aliyun.com/repository/public\` to use Aliyun's Maven mirror repository to speed up library downloading.`,
  },
  "download-retries": {
    desc: `How many times to retry a failed download from the same repository. Must not be negative.`,
  },
  "auto-update": {
    enabled: {
      desc: `Whether to enable auto update. See [Auto update](#auto-update).`,
    },
    channel: {
      desc: `Which build channel to follow: \`stable\` or \`experimental\`.`,
    },
  },
}

export default leafLoaderEn
