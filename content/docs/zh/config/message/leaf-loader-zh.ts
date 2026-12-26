import type { ConfigMessages } from "@/components/config/config-viewer"
import type config from "@/components/config/data/leaf-loader"

const zh: ConfigMessages<typeof config> = {
  "maven-central-mirrors": {
    desc: `用于下载 Minecraft 服务端所需依赖库的 Maven 中央仓库镜像。加载器会按列表顺序依次尝试。<br>
      如果服务器位于中国大陆，可将默认地址替换为 \`https://maven.aliyun.com/repository/public\`，以使用阿里云 Maven 镜像加快依赖库下载速度。`,
  },
  "download-retries": {
    desc: `从同一仓库下载失败后的重试次数，不能为负数。`,
  },
  "auto-update": {
    enabled: {
      desc: `是否启用自动更新。详见 [自动更新](#auto-update)。`,
    },
    channel: {
      desc: `自动更新所用的构建渠道，可选 \`stable\` 或 \`experimental\`。`,
    },
  },
}

export default zh
