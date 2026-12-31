import type { ConfigMessages } from "@/components/config/config-viewer"
import type config from "@/components/config/data/leaf-global-latest"

const zh: ConfigMessages<typeof config> = {
  async: {
    __desc__: `本节包含异步相关的功能，旨在通过将部分任务异步处理，来降低主线程（Server Thread）的负载。`,
    "async-entity-tracker": {
      enabled: {
        desc: `是否使用异步实体追踪。<br>
          这可以显著提升性能，尤其是在大量密集实体集中于小范围区域的场景中。<br>
          <br>
          __⚡推荐值：\`true\`__<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          实验性功能，正在积极测试中，如遇到问题请反馈。
          </div>`,
      },
      threads: {
        desc: `异步实体追踪可使用的最大线程数。<br>
          如果设为 &leq; \`0\`，将自动使用 CPU 核心数的 1/4，且最小为 1。<br>
          <br>
          __⚡推荐值：CPU 核心数的 1/2__`,
      },
    },
    "async-mob-spawning": {
      enabled: {
        desc: `是否使用异步生物生成。<br>
          <br>
          在生物生成量较多的服务器上，开启此功能可以带来近 15% 的性能。要使其生效，必须将 Paper 的 \`per-player-mob-spawns\` 配置项设为 \`true\`。<br>
          需要注意的是：此功能并不会将生物生成的所有逻辑完全异步（那样做非常不安全）。它只是将生物生成的一些开销较大的计算分担到另一个线程。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
    },
    "async-pathfinding": {
      enabled: {
        desc: `是否使用异步生物寻路。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "max-threads": {
        desc: `异步生物寻路可使用的最大线程数。<br>
          如果设为 &leq; \`0\`，将自动使用 CPU 核心数的 1/4，且最小为 1。<br>
          <br>
          __⚡推荐值：CPU 核心数的 1/3__`,
      },
      keepalive: {
        desc: `空闲线程的存活时间。<br>
          当线程超过此事件并且没有任务时，将会被销毁。<br>
          （单位：秒）`,
      },
      "queue-size": {
        desc: `异步生物寻路任务队列的最大容量。<br>
          如果设为 &leq; \`0\`，队列大小将会动态计算为 \`max-threads * 256\`。`,
      },
      "reject-policy": {
        desc: `当寻路任务队列已满时，接收到新任务时所采用的策略。<br>
          <ul>
          <li>\`FLUSH_ALL\`：立即在主线程上执行队列里所有等待中的任务。</li>
          <li>\`CALLER_RUNS\`：仅新提交的任务会直接在主线程上同步执行。</li>
          </ul>
          <br>
          __⚡推荐值：\`CALLER_RUNS\`__`,
      },
    },
    "async-playerdata-save": {
      enabled: {
        desc: `是否使用异步玩家数据保存（I/O 操作都很耗时）。`,
      },
    },
    "parallel-world-ticking": {
      enabled: {
        desc: `是否将不同世界的 tick 过程并行地分配到独立线程中执行，从而在多核系统上提升性能。<br>
          <br>
          Parallel World Ticking（又称“PWT”，或“平行世界”）是由 [SparklyPaper](https://github.com/SparklyPower/SparklyPaper) 提出的一个概念，其核心设计是让每个世界在独立的线程中进行 tick，以将原本集中在单一线程中的世界计算负载拆分开来。<br>
          在当前的 PWT 实现中，每个世界在开始下一次 tick 前，都会等待其他世界完成当前的 tick。更多细节可参考 SparklyPaper 的概念解释：[PARALLEL_WORLD_TICKING.md](https://github.com/SparklyPower/SparklyPaper/blob/13aff425238ea322658de0d9f4f7bd906bd9f431/docs/PARALLEL_WORLD_TICKING.md)。<br>
          <br>
          什么时候才推荐使用 PWT？
          <ol>
          <li>我实在无法迁移到 [Folia](https://papermc.io/software/folia) 核心或者 Folia fork。</li>
          <li>我使用的是多核服务器。</li>
          <li>玩家在各个世界中的分布较为均匀。</li>
          <li>（或者服务器有很多世界，例如 RPG 服务器）</li>
          </ol>
          <br>
          __⚡推荐值：\`false\`（仅在遇到特定性能瓶颈，且充分理解其风险的情况下才考虑是否启用）__<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          实验性功能，可能不稳定，并且可能与部分插件存在兼容性问题。
          </div>`,
      },
      threads: {
        desc: `用于 PWT 的线程数。<br>
          <br>
          __⚡推荐值：与世界数量相同__`,
      },
      "log-container-creation-stacktraces": {
        desc: `是否在创建容器时（如方块实体或者实体的物品栏实例）记录相关堆栈信息。<br>
          这对于调试潜在的并发问题非常有帮助。`,
      },
      "disable-hard-throw": {
        desc: `是否禁用与 PWT 相关的异常抛出（通常会直接导致崩服）。<br>
          <br>
          <div class="tip custom-block">
          <p class="custom-block-title custom-block-title-default">注意</p>
          这可以在服务器开发与测试阶段避免频繁崩溃，但可能会掩盖潜在的问题。请谨慎使用。
          </div>`,
      },
      "async-unsafe-read-handling": {
        desc: `是否在 PWT 中以同步方式执行部分异步任务。<br>
          这在解决插件兼容性问题上很有帮助，但会在很大程度上抵消 PWT 带来的性能收益。<br>
          <br>
          __⚡推荐值：\`BUFFERED\`__`,
      },
    },
  },
  performance: {
    __desc__: `本节包含性能调优相关的优化，旨在减少不必要的计算或使用更高效的方法优化服务器。`,
    "cache-biome": {
      enabled: {
        desc: `是否缓存方块位置的生物群系数据，而不是在每次查询时重新计算。<br>
          <br>
          __⚡推荐值：\`true\`（同时需要启用下方选项）__`,
      },
      "mob-spawning": {
        desc: `是否在生物生成逻辑中使用生物群系缓存。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      advancements: {
        desc: `是否在玩家进度判定逻辑中使用生物群系缓存。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
    },
    "check-survival-before-growth": {
      "cactus-check-survival": {
        desc: `是否在仙人掌尝试生长之前检查其是否能够生长。<br>
          如果服务器中存在大型仙人掌农场，此配置项可以提升性能。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
    },
    "create-snapshot-on-retrieving-blockstate": {
      desc: `是否默认在插件获取 \`BlockEntity\` / \`BlockState\` 时创建并使用其快照。<br>
        <br>
        一些插件可能会调用 \`getInventory().getHolder()\` 来获取物品栏的所有者，这会涉及 BlockState 的访问。<br>
        例如，当服务器中存在大量漏斗，并且插件在监听某些事件（如漏斗相关事件）时频繁调用该方法，会不断重新创建 BlockState 快照并序列化物品数据，这在大量、频繁调用的情况下开销非常高。<br>
        参阅 Paper 的 [API-to-get-a-BlockState-without-a-snapshot.patch#L6](https://github.com/PaperMC/Paper-archive/blob/b48403bd69f534ffd43fe2afb4e8e1f1ffa95fe1/patches/server/0160-API-to-get-a-BlockState-without-a-snapshot.patch#L6) 补丁以获取更多信息。
        <ul>
        <li>如果设为 \`true\`，每次插件调用相关方法时，都会创建 BlockState 的快照。</li>
        <li>如果设为 \`false\`，每次插件调用相关方法时，将直接获取目标 BlockState 本身，除非插件显式请求快照。这样可以提升性能，但如果插件的逻辑设计不当，可能存在目标方块状态被意外修改的风险。</li>
        </ul>
        <br>
        __⚡推荐值：\`false\`（仅当你遇到上述卡顿时）__`,
    },
    dab: {
      __desc__: `Dynamic Activation of Brain（简称 DAB）会在实体远离玩家时，降低其大脑 tick 计算的频率，以此优化实体 AI。若服务器中存在大量实体，这是一个值得采用的权衡优化和原版行为的优化方案。`,
      enabled: {
        desc: `是否启用 DAB。<br>
          <br>
          __⚡推荐值：\`true\`__
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>true</code></td></tr>
          <tr><td><i>原版行为</i></td><td><code>false</code>（或参阅下方的 <code>dab.blacklisted-entities</code>）</td></tr>
          </table>`,
      },
      "dont-enable-if-in-water": {
        desc: `非水生生物在水中时，是否不受 DAB 的影响。此配置项修复了 [Pufferfish#58](https://github.com/pufferfish-gg/Pufferfish/issues/58)。<br>
          如果设为 \`true\`，可以避免远离玩家的实体在水中溺死的问题。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "start-distance": {
        desc: `实体距离玩家多远时，才会开始受到 DAB 的影响。<br>
          （单位：方块）<br>
          <br>
          __⚡推荐值：\`8\`__`,
      },
      "max-tick-freq": {
        desc: `最远处的实体每隔多长时间进行一次寻路和 AI 相关行为的 tick 计算。<br>
          （单位：tick，默认值 20 tick = 1 秒）`,
      },
      "activation-dist-mod": {
        desc: `用于定义距离对实体 tick 计算频率的影响程度。公式：\`tick 频率 =（生物到玩家距离 ^2）/（2^ 此 activation-dist-mod 值）\`。
          <ul>
          <li>如果你希望距离越远的实体 __少__ tick 计算 一些，设为 \`7\`。</li>
          <li>如果你希望距离越远的实体 __多__ tick 计算 一些，设为 \`9\`。</li>
          </ul>
          <br>
          __⚡推荐值：\`7\`__`,
      },
      "blacklisted-entities": {
        desc: `DAB 黑名单，名单内的生物将不受 DAB 的影响。<br>
          <br>
          例如，一些生存服拥有很多基于实体寻路的生物农场或者刷怪塔。这些寻路式刷怪塔需要怪物拥有目标来吸引仇恨，这类刷怪塔可能会受 DAB 影响而无法正常工作。可以通过将对应生物类型添加到此黑名单，来解决刷怪塔无法工作的问题。<br>
          如果你的服务器中某些刷怪塔出现实体冻结、不移动的情况，而你不确定是否由 DAB 导致，可以尝试将对应生物添加到此黑名单，然后重启服务器并检查此问题是否修复。<br>
          <br>
          黑名单格式：\`[villager]\` 或 \`[villager, zombified_piglin]\`（可参见 [Paper 的 Javadoc](https://jd.papermc.io/paper/1.21.11/org/bukkit/entity/EntityType.html) 查看所有实体类型）。<br>
          <br>
          [💡 再深入一些？](guides/dab-blacklist-format)`,
      },
    },
    datapack: {
      "skip-inactive-entity-for-execute-command": {
        desc: `是否在使用 \`/execute\` 命令时跳过选择处于非活跃状态的实体。<br>
          这可以在拥有大量数据包函数的服务器上提升性能。`,
      },
    },
    "despawn-time": {
      "proactive-weak-loading-despawn": {
        desc: `是否启用对弱加载实体的主动消失检查。<br>
          这可以帮助缓解在弱加载区块中加载和 tick 大量累积的实体而导致的卡顿。<br>
          仅在 Paper 世界配置中配置了 [despawn-time](https://docs.papermc.io/paper/reference/world-configuration/#entities_spawning_despawn_time__entity_type_) 选项时，此配置项才会生效。<br>
          <br>
          __⚡推荐值：\`true\`__<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          实验性功能，正在积极测试中，如遇到问题请反馈。
          </div>`,
      },
    },
    "dont-save-entity": {
      "dont-save-primed-tnt": {
        desc: `是否在区块卸载时不保存已点燃的 TNT 实体。<br>
          当玩家意外掉线或者玩家远离导致区块被卸载时，此功能可防止机器被 TNT 炸毁。适用于拥有较多 TNT 相关机器的生存服。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "dont-save-falling-block": {
        desc: `是否在区块卸载时不保存下落的方块（如沙子、沙砾）。<br>
          这可以避免在服务器重启或区块重新加载后，受卡顿影响导致下落的方块出现潜在的问题。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
    },
    "enable-cached-minecraft-to-bukkit-entitytype-convert": {
      desc: `是否缓存 *Minecraft EntityType* 到 *Bukkit EntityType* 的类型转换结果。<br>
        该转换在生物生成逻辑中可能有一定性能开销，进行缓存可以略微提升性能。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "entity-goal": {
      "start-tick-chance": {
        __desc__: `常见生物的意向执行尝试的检查频率。<br>
          在原版中，生物会在每 tick 检查是否可以开始执行某个意向，随后执行意向任务。通过增加下方配置项的数值来降低检查频率，可以显著提高性能，但可能会对游戏体验有轻微影响。<br>
          如果设为 \`-1\`，则遵循原版的 tick 频率。<br>
          <br>
          __⚡推荐值:__
          <table>
          <thead><tr><th>生物</th><th>开始 Tick 的频率</th></tr></thead>
          <tbody>
          <tr><td>nearest-attackable-target</td><td>20</td></tr>
          <tr><td>follow-parent</td><td>20</td></tr>
          <tr><td>avoid-entity</td><td>20</td></tr>
          <tr><td>temptation</td><td>20</td></tr>
          <tr><td>enderman-look-for-player</td><td>20</td></tr>
          </tbody></table>`,
        "nearest-attackable-target": {
          desc: `实体检查是否能执行 __最近的可攻击目标__ 意向的频率。`,
        },
        "follow-parent": {
          desc: `实体检查是否能执行 __跟随父母__ 意向的频率。`,
        },
        "avoid-entity": {
          desc: `实体检查是否能执行 __远离特定生物__ 意向的频率。`,
        },
        temptation: {
          desc: `实体检查是否能执行 __跟随手持指定物品玩家__ 意向的频率。`,
        },
        "enderman-look-for-player": {
          desc: `末影人检查是否能执行 __被玩家注视__ 意向的频率。`,
        },
      },
    },
    "faster-random-generator": {
      enabled: {
        desc: `是否使用 Java 17 中引入的更快的随机数生成器（\`Xoroshiro128PlusPlus\`）。<br>
          随机数生成在 Minecraft 中几乎无处不在，此功能可以显著提升性能。<br>
          <br>
          __⚡推荐值：\`true\`__<br>
          <br>
          <div class="tip custom-block">
          <p class="custom-block-title custom-block-title-default">注意</p>
          该功能需要使用 支持 \`Xoroshiro128PlusPlus\` 的 JVM，部分 JRE 可能不支持。
          </div>`,
      },
      "enable-for-worldgen": {
        desc: `是否为世界生成使用更快的随机数生成器。<br>
          <ul>
          <li>如果设为 \`true\`，与世界生成相关的 \`Random\` 调用将使用上方的 \`random-generator\` 指定的随机数生成器，世界生成将会与原版略有不同。</li>
          <li>如果设为 \`false\`，与世界生成相关的 \`Random\` 调用将使用原版随机数生成器。</li>
          </ul>
          <br>
          __⚡推荐值：\`true\`__
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>true</code></td></tr>
          <tr><td><i>原版行为</i></td><td><code>false</code></td></tr>
          </table>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">警告</p>
          此配置项将影响世界生成，地形等将会与原版略有不同。
          </div>`,
      },
      "warn-for-slime-chunk": {
        desc: `在使用快速随机数生成器生成史莱姆区块时，是否在服务器启动时输出警告消息到控制台。`,
      },
      "use-legacy-random-for-slime-chunk": {
        desc: `是否使用原版随机数生成器（\`java.util.Random\`）来生成史莱姆区块，以保持原版行为。<br>
          如果服务器中已存在史莱姆农场或依赖史莱姆区块的红石机器，请开启此配置项; 否则，史莱姆区块的坐标将会偏移。<br>
          <br>
          __⚡推荐值：（取决于你服务器的类型，详见下方的“基于目标的推荐值”）__
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>false</code></td></tr>
          <tr><td><i>原版行为</i></td><td><code>true</code></td></tr>
          </table>`,
      },
    },
    "faster-structure-gen-future-sequencing": {
      desc: `是否在世界结构生成中使用更快的任务排序。<br>
        <br>
        __⚡推荐值：\`true\`__<br>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">注意</p>
        在可能存在的边缘情况下，这可能会导致结构生成任务的合并顺序不一致，从而引起结构生成结果和原版有差异。
        </div>`,
    },
    "only-tick-items-in-hand": {
      desc: `是否仅在玩家主手或副手持有物品时才对手上物品进行 tick 计算和更新，而不是像在原版一样对整个物品栏进行多余的更新。<br>
        此配置项目前仅影响指南针和地图物品的更新。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "optimize-block-entities": {
      desc: `是否为方块实体的 ticker 存储使用更高效的 map 数据结构。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "optimize-entity-activation": {
      desc: `[TODO]`,
    },
    "optimize-mob-despawn": {
      desc: `是否为生物自然消失使用更高效的逻辑。<br>
        这避免了在原版中生物自然消失中，遍历所有玩家并逐一计算生物与玩家距离所带来的高昂开销。<br>
        <br>
        建议同时添加 JVM 启动参数 [\`-DLeaf.enableFMA=true\`](jvm-flags#-dleafenablefma) 以获得更好的性能。<br>
        <br>
        __⚡推荐值：\`true\`__<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">实验性功能</p>
        实验性功能，正在积极测试中，如遇到问题请反馈。
        </div>`,
    },
    "optimize-mob-spawning": {
      desc: `在生物生成中，是否使用更高效的逻辑来收集可生成的区块和查找附近的玩家。<br>
        <br>
        __⚡推荐值：\`true\`__
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">实验性功能</p>
        实验性功能，正在积极测试中，如遇到问题请反馈。
        </div>`,
    },
    "optimize-no-action-time": {
      "disable-light-check": {
        desc: `是否在怪物的 \`noActionTime\` 更新过程中跳过光照检测。<br>
          在不对每个实体的 tick 进行光照等级判断的情况下，直接将 \`noActionTime\` 计数器加 1。<br>
          在原版中，如果怪物处于光照等级高于特定阈值的位置，该计数器会增加 2。<br>
          <br>
          __⚡推荐值：\`true\`__
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>true</code></td></tr>
          <tr><td><i>原版行为</i></td><td><code>false</code></td></tr>
          </table>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          实验性功能，正在积极测试中，如遇到问题请反馈。
          </div>`,
      },
    },
    "optimize-player-movement": {
      desc: `是否优化玩家移动处理，跳过不必要的方块边缘检查，并避免冗余的视距更新。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "optimize-random-tick": {
      desc: `是否使用重写的随机刻系统。<br>
        <br>
        重写的随机刻系统使用加权统计与采样的方式，在活跃区块中选择可 tick 计算的方块，从而减少原版随机刻逻辑中频繁选中不可 tick 位置所带来的不必要开销。<br>
        <br>
        __⚡推荐值：\`true\`__<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">实验性功能</p>
        实验性功能，正在积极测试中，如遇到问题请反馈。
        </div>`,
    },
    "optimize-waypoint": {
      desc: `是否仅在玩家所在的方块坐标发生变化时，才更新其定位栏的路径点追踪数据。<br>
        <br>
        __⚡推荐值：\`true\`__<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">实验性功能</p>
        实验性功能，正在积极测试中，如遇到问题请反馈。
        </div>`,
    },
    "optimized-powered-rails": {
      desc: `是否优化动力铁轨的逻辑。<br>
        将使用完全重写的动力铁轨迭代逻辑，在保持原版行为一致的前提下，性能可提升约 4 倍。<br>
        该实现最初基于 Fabric 模组 [FX's Rail Optimization](https://modrinth.com/mod/rail-optimization)，作者为 [Fx Morin](https://github.com/FxMorin)。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "reduce-packets": {
      __desc__: `本节包含减少无用数据包发送的相关功能。`,
      "reduce-entity-move-packets": {
        desc: `是否减少发送给玩家的无用实体移动数据包（例如极小幅度的移动）。<br>
          这可以略微节省带宽并减少客户端的处理负担。在实体数量较多或出现轻微卡顿时，有希望使移动看起来更流畅。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "reduce-entity-motion-packets": {
        desc: `是否过滤无用的实体运动数据包（\`ClientboundSetEntityMotionPacket\`）。<br>
          这可以显著降低大型服务器的网络（Netty）使用量（最高可达 ~60%），同时经过精心过滤，确保不会对客户端造成任何视觉上的副作用（画面异常）。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "disable-useless-particles": {
        desc: `是否禁用服务器端的装饰性粒子逻辑（疾跑、死亡、状态效果、水花和气泡柱粒子）。<br>
          由于客户端本身已经显示了大部分这些粒子，因此不需要服务器端的粒子逻辑。启用此配置项可以节省网络带宽和服务器负载。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
    },
    "reduced-intervals": {
      "increase-time-statistics": {
        desc: `与时间相关的统计信息增加的频率（总游戏时间，自上次死亡以来的时间等等的时间增长频率）。<br>
          （单位：tick）<br>
          修改此值不会改变统计数据自原版以来的增长速度。<br>
          <br>
          例如：
          <ul>
          <li>如果设为 \`20\`，总游戏时间将每隔 1 秒增加 20 ticks。</li>
          <li>如果设为 \`100\`，总游戏时间将每隔 5 秒增加 100 ticks。</li>
          <li>如果设为 &leq; \`0\`，将默认与 Paper 一致。</li>
          </ul>
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td><code>100</code></td><td><code>1</code></td><td><code>1</code></td><td><code>1</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>100</code></td></tr>
          <tr><td><i>原版行为</i></td><td>1</td></tr>
          </table>`,
      },
      "update-entity-line-of-sight": {
        desc: `更新一个实体是否在另一个实体视线内的频率。<br>
          （单位：tick）<br>
          如果设为 &leq; \`0\`，将默认与 Paper 一致。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td><code>4</code></td><td><code>4</code></td><td><code>1</code></td><td><code>1</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td><code>10</code></td></tr>
          <tr><td><i>原版行为</i></td><td><code>1</code></td></tr>
          </table>`,
      },
    },
    "reuse-random-ticking-blockpos": {
      desc: `是否在随机方块 tick 时是否复用部分 BlockPos 实例<br>
        这可以在大量随机方块 tick 时略微减少内存分配和 GC 开销。<br>
        <br>
        __⚡推荐值：\`false\`__<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">实验性功能</p>
        实验性功能，正在积极测试中，可能与某些插件冲突或导致方块 tick 的位置偏移。请谨慎使用，并报告任何遇到的问题。
        </div>`,
    },
    "skip-map-item-data-updates-if-map-does-not-have-craftmaprenderer": {
      desc: `当地图没有渲染器（\`CraftMapRenderer\`）时，是否跳过地图内容的更新。<br>
        如果使用了 ImageMap 等能创建大量自定义图片地图的插件，此配置项可以提升性能。<br>
        <br>
        __⚡推荐值：\`true\`__
        <table>
        <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
        <tr><td><i>优化</i></td><td><code>true</code></td></tr>
        <tr><td><i>原版行为</i></td><td><code>false</code></td></tr>
        </table>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">注意</p>
        开启此配置项可能会导致原版地图物品的内容停止更新。
        </div>`,
    },
    "sleeping-block-entity": {
      desc: `是否使用 [锂](https://www.mcmod.cn/class/2292.html) mod 的“睡觉的方块实体”优化。<br>
        当漏斗和其他方块实体未处于活跃状态时将不会进行 tick 计算。当接收到新任务之后会被唤醒并正常进行计算。<br>
        这可以有效减少卡顿，特别是在有着大量漏斗或其他方块实体的生电服或者生存服。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "throttle-mob-spawning": {
      enabled: {
        desc: `是否跳过生成失败次数过多的区块内的生物生成。<br>
          在每个区块中，当多次生物生成失败并超过以下配置的 \`min-failed\` 最小失败次数后，将使用 \`spawn-chance\` 百分比来限制特定生物的生成尝试。<br>
          \`spawn-chance\` 的有效范围为 0.0 到 100.0。<br>
          达到生成数量上限的生成失败将不会计入失败次数；并且一旦成功生成生物，失败计数将被重置。`,
      },
      monster: {
        "min-failed": {
          desc: `敌对生物生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，敌对生物所使用的刷怪概率。`,
        },
      },
      creature: {
        "min-failed": {
          desc: `动物生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，动物所使用的刷怪概率。`,
        },
      },
      ambient: {
        "min-failed": {
          desc: `蝙蝠生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，蝙蝠所使用的刷怪概率。`,
        },
      },
      axolotls: {
        "min-failed": {
          desc: `美西螈生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，美西螈所使用的刷怪概率。`,
        },
      },
      underground_water_creature: {
        "min-failed": {
          desc: `发光鱿鱼生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，发光鱿鱼所使用的刷怪概率。`,
        },
      },
      water_creature: {
        "min-failed": {
          desc: `鱿鱼、海豚生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，鱿鱼、海豚所使用的刷怪概率。`,
        },
      },
      water_ambient: {
        "min-failed": {
          desc: `热带鱼生成失败次数超过此值时，将被限制生成频率。`,
        },
        "spawn-chance": {
          desc: `在达到上方的 \`min-failed\` 值后，热带鱼所使用的刷怪概率。`,
        },
      },
    },
    "use-virtual-thread": {
      "bukkit-async-scheduler": {
        desc: `是否为 __Bukkit 异步任务调度器（CraftAsyncScheduler）__ 使用 Java 21 引入的 [虚拟线程（Virtual Thread）](https://javaguide.cn/java/concurrent/virtual-thread.html)。<br>
          这可能会提升大量使用 Bukkit 异步调度器的插件的性能。<br>
          <br>
          __⚡推荐值：\`true\`（仅当所有插件都支持虚拟线程时）__`,
      },
      "folia-async-scheduler": {
        desc: `是否为 __Folia 异步任务调度器（FoliaAsyncScheduler）__ 使用 Java 21 引入的 [虚拟线程（Virtual Thread）](https://javaguide.cn/java/concurrent/virtual-thread.html)。<br>
          这可能会提升大量使用 Folia 异步调度器的插件的性能。<br>
          <br>
          __⚡推荐值：\`true\`（仅当所有插件都支持虚拟线程时）__`,
      },
      "async-chat-executor": {
        desc: `是否使用 Java 21 引入的 [虚拟线程（Virtual Thread）](https://javaguide.cn/java/concurrent/virtual-thread.html) 来处理异步聊天。<br>
          <br>
          __⚡推荐值：\`true\`__`,
      },
      "download-pool": {
        desc: `是否使用 Java 21 引入的 [虚拟线程（Virtual Thread）](https://javaguide.cn/java/concurrent/virtual-thread.html) 来处理玩家档案与头颅皮肤的获取。<br>
          <br>
          __⚡推荐值：\`false\`__`,
      },
    },
  },
  fixes: {
    __desc__: `本节包含对特定问题的修复。`,
    "prevent-moving-into-weak-loaded-chunks": {
      __desc__: `是否阻止实体进入弱加载区块。`,
      enabled: {
        desc: `设为 \`true\` 以启用以下功能。`,
      },
      projectiles: {
        desc: `是否阻止弹射物进入弱加载区块。`,
      },
    },
    "vanilla-bug-fix": {
      __desc__: `本节包含对 Minecraft 原版的问题修复。`,
      "mc-152094": {
        desc: `是否修复末地船在区块边缘生成时被截断的问题。<br>
          Mojira 问题跟踪链接：[MC-152094](https://mojira.dev/MC-152094)。`,
      },
      "mc-270656": {
        desc: `是否修复 \`还要啥火箭啊？\` 进度触发的错误检查逻辑。<br>
          Mojira 问题跟踪链接：[MC-270656](https://mojira.dev/MC-270656)。`,
      },
      "mc-301114": {
        desc: `是否修复战斗跟踪器（Combat Tracker）中，因生物受到持续性伤害导致的内存泄漏。<br>
          Mojira 问题跟踪链接：[MC-301114](https://mojira.dev/MC-301114)。`,
      },
      "mc-301114-max-entries": {
        desc: `生物战斗跟踪器中允许的最大条目。<br>
          仅当上方的 \`mc-301114\` 设为 \`true\` 时才会生效。`,
      },
    },
  },
  "gameplay-mechanisms": {
    __desc__: `本节包含修改或改进游戏机制的相关功能。`,
    "afk-command": {
      enabled: {
        desc: `是否开启基于 Minecraft 原版 [玩家空闲机制](https://zh.minecraft.wiki/w/%E6%9C%8D%E5%8A%A1%E7%AB%AF%E9%85%8D%E7%BD%AE%E6%96%87%E4%BB%B6%E6%A0%BC%E5%BC%8F#:~:text=%E7%8E%A9%E5%AE%B6%E7%9A%84%E7%A9%BA%E9%97%B2%E6%97%B6%E9%97%B4) 的 AFK 命令。玩家可以使用 \`/afk\` 命令切换 AFK 状态，其 AFK 状态也会显示在 Tab 列表中。<br>
          <br>
          同时请在 Purpur 配置中将 \`kick-if-idle\` 设置为 \`false\`，以避免玩家进入 AFK 状态时被踢出服务器。其余 AFK 相关设置（如 AFK 提示消息和 Title 提示）同样位于 Purpur 配置中。`,
      },
    },
    "allow-tripwire-dupe": {
      desc: `是否恢复已在 1.21.2 快照 24w33a 与 24w36a 中修复的绊线复制漏洞（[MC-59471](https://bugs.mojang.com/browse/MC/issues/MC-59471)），也被称为 String Dupe。`,
    },
    "book-writing": {
      enabled: {
        desc: `是否允许书本可写入。<br>
          如果设为 \`false\`，拥有权限 \`gale.writebooks\` 的玩家（默认：\`op\`）仍然可以写入并使用书本。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td>-</td><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td>-</td></tr>
          <tr><td><i>原版行为</i></td><td><code>true</code></td></tr>
          </table>`,
      },
    },
    "death-item-drop-knockback": {
      "drop-around": {
        desc: `玩家死亡时是否将掉落物随机散落在其周围。
          <ul>
          <li>如果设为 \`true\`，掉落物将被施加随机偏移并散落在玩家周围。</li>
          <li>如果设为 \`false\`，掉落物将直接掉落在玩家下方。</li>
          </ul>`,
      },
      "horizontal-force": {
        desc: `玩家死亡时，掉落物所受到的水平方向基础速度。`,
      },
      "vertical-force": {
        desc: `与 \`horizontal-force\` 类似，但作用于垂直方向速度。`,
      },
    },
    "ice-and-snow-chance": {
      desc: `降雨和降雪发生的概率。
        <ul>
        <li>如果希望更低的降雨降雪概率，请将该值调高。</li>
        <li>如果希望降雨降雪的行为更接近原版，请将该值调至接近 \`48\`。</li>
        </ul>
        __⚡推荐值：\`384\` (\`384 = 48 * 8\`)__
        <table>
        <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
        <tr><td><i>优化</i></td><td><code>384</code></td></tr>
        <tr><td><i>原版行为</i></td><td><code>48</code></td></tr>
        </table>`,
    },
    "inventory-overflow-event": {
      enabled: {
        desc: `是否启用物品栏溢出事件。当插件使用 \`Inventory#addItem\` 向玩家物品栏添加物品且目标物品栏已满时，会触发该事件。<br>
          <br>
          <div class="tip custom-block">
          <p class="custom-block-title custom-block-title-default">注意</p>
          这并不是一个推荐的解决方案！请尽快重构你的插件逻辑，直接使用 \`Inventory#addItem\` 方法返回的 Map 结果！
          </div>`,
      },
      "listener-class": {
        desc: `监听该物品栏溢出事件的完整监听器类名。请替换为你自己的监听器类的类名以使用此事件。`,
      },
    },
    knockback: {
      __desc__: `本节包含调整击退相关行为的功能。`,
      "snowball-knockback-players": {
        desc: `是否允许雪球击退玩家。`,
      },
      "egg-knockback-players": {
        desc: `是否允许鸡蛋击退玩家。`,
      },
      "can-player-knockback-zombie": {
        desc: `是否允许玩家使用空手、武器或抛射物击退僵尸。`,
      },
      "old-blast-protection-explosion-knockback": {
        desc: `是否使用 ≤ 1.20.4 版本的爆炸击退行为，该行为适用于带有爆炸保护附魔的盔甲。
          <ul>
          <li>如果设为 \`true\`，爆炸击退将基于玩家身上的爆炸保护附魔等级进行计算，其击退力度略大于 1.20.4 之后的版本。</li>
          <li>如果设为 \`false\`，爆炸击退将遵循当前 MC 版本的原版行为。</li>
          </ul>`,
      },
      "use-legacy-tracker-ticking": {
        desc: `[TODO]`,
      },
      "knockback-synchronization": {
        desc: `近战命中时，如果服务端仍判定玩家在空中，Leaf 会根据近期稳定的延迟数据预测玩家是否已在客户端落地。如果已落地，则按地面状态计算垂直击退。启用 KnockbackSync 插件时，此配置项不生效。`,
      },
    },
    "locator-bar-max-distance": {
      desc: `[TODO]`,
    },
    "only-player-pushable": {
      desc: `是否仅允许玩家被实体推动。<br>
        如果设为 \`true\`，此配置项将覆盖 Paper 全局及世界配置中与碰撞相关的设置，并且生物不会因超过 [maxEntityCramming](https://minecraft.wiki/w/Game_rule#:~:text=entity%20cramming%20damage) 游戏规则上限而死亡。<br>
        <br>
        __⚡推荐值：\`true\`__<br>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">注意</p>
        这可能会破坏依赖生物碰撞来推动生物掉落或通过超过 [maxEntityCramming](https://minecraft.wiki/w/Game_rule#:~:text=entity%20cramming%20damage) 游戏规则上限来杀死生物的刷怪塔。
        </div>`,
    },
    player: {
      "max-use-item-distance": {
        desc: `玩家使用物品进行交互时允许的最大距离。<br>
          （单位：方块）<br>
          <br>
          一些 [无政府服](https://minecraftservers.org/type/anarchy) 或类似类型的服务器可能允许玩家使用黑客端作弊。如果你希望玩家能够使用基于发包的，与水晶相关的模块功能（如 CEV Breaker、BedAura 等），可能需要调整此配置项。<br>
          通常建议将其设为 \`10.0000001\` 以允许玩家使用相关的黑客端功能。<br>
          如果设为 \`-1\`，将禁用此最远物品交互距离的检查。<br>
          <br>
          __⚡推荐值：\`10.0000001\`（适用于无政府服）__<br>
          <br>
          <div class="tip custom-block">
          <p class="custom-block-title custom-block-title-default">注意</p>
          如果设为 \`-1\` 或极大的数值，玩家将可以使用黑客端的一些发包功能，并且可能利用 [Nocom 漏洞](https://github.com/nerdsinspace/nocom-explanation)。调整此选项前请充分评估潜在风险。
          </div>`,
      },
      "update-players-every-tick": {
        desc: `将玩家移动的检查频率从每两刻一次提高到每刻一次。其他玩家可能更早看到移动，但带宽占用会显著增加。在 30 名玩家同时移动的测试中，每名玩家的出站流量增加了约 34%。`,
      },
    },
    "spawner-settings": {
      enabled: {
        desc: `是否启用下方的自定义刷怪笼配置项。以下配置项仅影响刷怪笼生成的生物，不影响生物自然生成。`,
      },
      checks: {
        "light-level-check": {
          desc: `是否检查光照等级是否满足生物生成条件。
            <ul>
            <li>如果设为 \`true\`，刷怪笼将使用与对应生物的自然生成相同的光照条件来尝试生成。</li>
            <li>如果设为 \`false\`，刷怪笼将遵循原版行为，不检查光照等级。</li>
            </ul>`,
        },
        "spawner-max-nearby-check": {
          desc: `是否检查附近的生物数量是否已达到最大生成数量限制。刷怪笼会在生物过多时停止生成，以防止过度拥挤。
            <ul>
            <li>如果设为 \`true\`，刷怪笼将遵循原版行为，在附近生物数量超过上限时不再生成新生物。</li>
            <li>如果设为 \`false\`，刷怪笼将始终尝试生成生物，不检查附近生物数量。</li>
            </ul>`,
        },
        "check-for-nearby-players": {
          desc: `是否检查有玩家在生物的生成半径内才允许生成生物。
            <ul>
            <li>如果设为 \`true\`，刷怪笼将始终尝试生成生物，不检查附近是否存在玩家。</li>
            <li>如果设为 \`false\`，仅在附近存在玩家时才会尝试生成生物。</li>
            </ul>`,
        },
        "spawner-block-checks": {
          desc: `是否在生成点被方块阻挡时阻止生成尝试。`,
        },
        "water-prevent-spawn-check": {
          desc: `是否在生成点存在水时阻止生成尝试。`,
        },
        "ignore-spawn-rules": {
          desc: `是否忽略生物的附加生成规则。<br>
            <br>
            许多生物都有额外的生成限制，例如只能在特定方块上生成，或禁止在某些方块上生成。例如，大多数动物只能在草方块上生成，而疣猪兽无法在下界疣块、岩浆块或菌光体上生成。你可以在 [Additional Rules](https://minecraft.wiki/w/Mob_spawning#:~:text=additional%20rules) 中查看这些规则。<br>
            <br>
            此配置项与上方的 \`spawner-block-checks\` 和 \`water-prevent-spawn-check\` 相互独立，互不影响。`,
        },
      },
      "min-spawn-delay": {
        desc: `刷怪笼每次生成尝试之间的最小间隔。数值越高，刷怪笼生成速度越慢。<br>
          （单位：tick）`,
      },
      "max-spawn-delay": {
        desc: `刷怪笼每次生成尝试之间的最大间隔。数值越高，刷怪笼生成速度越慢。<br>
          （单位：tick）`,
      },
    },
    "use-spigot-item-merging-mechanism": {
      desc: `是否基于物品的 tick 顺序来合并掉落物，这是 Spigot 长期以来的默认行为。<br>
        <br>
        在 Spigot 中，后 tick 的物品实体会合并到先 tick 的实体上。如果合并半径相对较大，可以避免掉落物卡在一些非预期的奇怪位置。因此，这对于会产生大量掉落物的刷怪塔或红石装置非常有用。<br>
        而在原版中，掉落物合并是基于物品堆叠数量进行的，数量较少的物品堆会合并到数量较多的堆中。
        <table>
        <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
        <tr><td><i>SMP 友好</i></td><td><code>true</code></td></tr>
        <tr><td><i>原版行为</i></td><td><code>false</code></td></tr>
        </table>`,
    },
    "use-vanilla-hopper": {
      desc: `是否使用较激进的方式，让 Paper 上的漏斗行为更接近于原版行为。<br>
        推荐和 \`performance.sleeping-block-entity\` 配合使用。<br>
        <table>
        <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
        <tr><td><i>SMP 友好</i></td><td><code>true</code></td></tr>
        <tr><td><i>原版行为</i></td><td><code>false</code></td></tr>
        </table>`,
    },
  },
  network: {
    __desc__: `本节包含与网络相关的功能。`,
    "async-switch-state": {
      desc: `是否异步处理玩家连接状态切换逻辑。<br>
        这可以修复由原版逻辑设计缺陷导致的，利用漏洞使主线程阻塞的问题。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "chat-message-signature": {
      desc: `是否开启 MC 1.19.1 引入的聊天消息签名。<br>
        <ul>
        <li>如果设为 \`true\`，聊天消息将被签名，并且可以像原版一样进行举报。</li>
        <li>如果设为 \`false\`，将禁用聊天签名，玩家无法举报消息，且进服时不会显示“不安全聊天”的警告弹窗。</li>
        </ul>
        <br>
        __⚡推荐值：\`false\`__（仅限离线模式服务器或拥有其他聊天管理策略的服务器）`,
    },
    keepalive: {
      "send-multiple": {
        desc: `是否发送比原版更频繁的 keepalive 数据包。
          <ul>
          <li>如果设为 \`true\`，每秒向每个客户端发送一个 keepalive 数据包，如果他们在 30 秒内响应至少一个数据包，则不会被踢出。</li>
          <li>如果设为 \`false\`，则遵循 Paper 的行为，每秒向每个客户端发送一个 keepalive 数据包，如果客户端在 30 秒内没有响应或响应顺序错误，则会被踢出。</li>
          <li>在原版中，每 15 秒向每个客户端发送一个 keepalive 数据包，如果他们未响应，则会被踢出。</li>
          </ul>
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td><code>true</code></td><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td>-</td></tr>
          <tr><td><i>原版行为</i></td><td>-（此配置项不会影响游戏机制）</td></tr>
          </table>`,
      },
    },
    "optimize-non-flush-packet-sending": {
      desc: `是否通过使用 Netty 的 [\`lazyExecute\`](https://netty.io/4.2/api/io/netty/util/concurrent/SingleThreadEventExecutor.html#lazyExecute(java.lang.Runnable)) 方法来优化非 flush 数据包的发送。该方式可以减少线程竞争和不必要的唤醒开销，适用于部分网络相关操作的逻辑。<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">警告</p>
        该配置项已知与 ProtocolLib __不兼容__，并且可能与有着大量发包操作的插件不兼容。<br>
        启用后需要重启服务器才能生效。请谨慎使用。
        </div>`,
    },
    "premium-account-slow-login-timeout": {
      desc: `进服时，允许正版账户成功进入的最长时间。<br>
        （单位：tick）
        <ul>
        <li>如果超出此时间，玩家的连接将被关闭。</li>
        <li>如果设为 &leq; \`0\`，将默认与原版一致，目前为 \`600\` ticks（30 秒）。</li>
        </ul>
        <table>
        <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
        <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
        <tr><td>-</td><td><code>-1</code></td><td><code>-1</code></td><td><code>-1</code></td></tr>
        </table>
        <table>
        <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
        <tr><td><i>优化</i></td><td>-</td></tr>
        <tr><td><i>原版行为</i></td><td><code>-1</code></td></tr>
        </table>`,
    },
    "protocol-support": {
      __desc__: `熙熙攘攘，我们的协议。<br>
        本部分包含为一些提升游戏体验（QoL）的实用模组提供额外的协议支持。<br>
        <br>
        这些额外的协议支持仅在客户端安装了相应模组时才会生效。这意味着，如果开启了特定的协议支持，并且玩家在客户端安装了对应模组，他们可以使用下方配置中描述的额外功能；但对于没有安装相应模组的玩家，一切都和之前一样。<br>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">注意</p>
        开启协议支持后，可能导致和 [ViaVersion](https://modrinth.com/plugin/viaversion) 不兼容。<br>
        并且我们建议玩家使用与服务器核心相同版本的客户端，并安装对应模组的最新版本，否则将会无法进入服务器。
        </div>`,
      "strict-mode": {
        desc: `Leaves 协议支持功能发生异常时，是否直接抛出错误而不是仅记录日志。`,
      },
      "jade-protocol": {
        desc: `是否开启对 [Jade](https://modrinth.com/mod/jade) 的协议支持。<br>
          如果设为 \`true\`，安装了 Jade 模组的玩家可以在客户端显示储存容器中的物品信息，熔炉燃烧进度，酿造台进度，篝火上的食物，蜂巢中的蜜蜂数据等更多贴合原版的功能。`,
      },
      "appleskin-protocol": {
        desc: `是否开启对 [AppleSkin](https://modrinth.com/mod/appleskin) 的协议支持。<br>
          如果设为 \`true\`，安装了 AppleSkin 模组的玩家可以在客户端显示准确的饱和度 / 消耗度。`,
      },
      "appleskin-protocol-sync-tick-interval": {
        desc: `服务器向已安装 AppleSkin 模组的客户端同步数据的频率。<br>
          仅在上方的 \`appleskin-protocol\` 为 \`true\` 时生效。<br>
          （单位：tick，默认 20 tick = 1 秒）`,
      },
      "asteorbar-protocol": {
        desc: `是否开启对 [AsteorBar](https://modrinth.com/mod/asteorbar) 的协议支持。<br>
          如果设为 \`true\`，安装了 AsteorBar 模组的玩家可以在客户端显示准确的饱和度 / 消耗度。`,
      },
      "chatimage-protocol": {
        desc: `是否开启对 [ChatImage](https://modrinth.com/mod/chatimage) 的协议支持。<br>
          如果设为 \`true\`，安装了 ChatImage 模组的玩家可以看到使用 CICode 格式发送的图片。`,
      },
      "xaero-map-protocol": {
        desc: `是否开启对 [XaeroMap](https://modrinth.com/mod/xaeros-minimap) 的协议支持。<br>
          如果设为 \`true\`，安装了 Xaero's MiniMap 或 Xaero's WorldMap 模组的玩家可以基于下方 \`protocol-support.xaero-map-server-id\` 存储和服务器挂钩的玩家坐标点与死亡点，防止服务器名称或 IP 更改时数据被删除或刷新。`,
      },
      "xaero-map-server-id": {
        desc: `用于 XaeroMap 识别服务器的唯一数字 ID。<br>
          即使服务器名称或 IP 地址发生变化，也可防止标记点被删除或刷新。如有需要可自行修改。<br>
          该值将在首次启动服务器时随机生成。`,
      },
      "syncmatica-protocol": {
        desc: `是否开启对 [Syncmatica](https://modrinth.com/mod/syncmatica) 的协议支持。<br>
          如果设为 \`true\`，安装了 Syncmatica 模组的玩家可以上传或下载服务器共享的 [投影](https://modrinth.com/mod/litematica) 文件。所有安装了 Syncmatica 模组的玩家都可以查看并使用其他玩家共享的投影。`,
      },
      "syncmatica-quota": {
        desc: `是否限制每个共享投影的文件大小。`,
      },
      "syncmatica-quota-limit": {
        desc: `上传至服务器的共享投影的最大单个文件大小。<br>
          （单位：字节，默认 40,000,000 字节 ≈ 38 MB）`,
      },
      "do-a-barrel-roll-protocol": {
        desc: `是否开启对 [Do a Barrel Roll](https://modrinth.com/mod/do-a-barrel-roll) 的协议支持。<br>
          如果设为 \`true\`，Do a Barrel Roll 的视觉效果将同步给其他已安装该模组的玩家。`,
      },
      "do-a-barrel-roll-allow-thrusting": {
        desc: `是否允许玩家在客户端配置中启用 \`enable_thrust\` 选项。`,
      },
      "do-a-barrel-roll-force-enabled": {
        desc: `是否强制对所有已安装该模组的玩家启用该模组，无视其客户端配置。`,
      },
      "do-a-barrel-roll-force-installed": {
        desc: `是否拒绝未在客户端安装该模组的玩家加入服务器。`,
      },
      "do-a-barrel-roll-installed-timeout": {
        desc: `等待客户端响应 \`do_a_barrel_roll:config_sync\` 数据包的超时时间。<br>
          （单位：tick）<br>
          若超过该时间仍未响应，则未安装该模组的玩家将被踢出服务器。`,
      },
    },
  },
  misc: {
    __desc__: `本节包含一些杂项功能。`,
    "allow-non-ascii-unquoted-string": {
      desc: `[TODO]`,
    },
    "connection-message": {
      __desc__: `玩家连接提示，当玩家加入或离开服务器时广播发送给所有在线玩家。<br>
        该消息需要使用 [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/) 格式。<br>
        如果将下方的 \`message\` 设为 \`default\`，将使用原版的进服 / 退服提示。<br>
        如果将下方的 \`enabled\` 设为 \`false\`，则将禁用连接提示，并由其他插件负责发送提示信息。<br>
        <br>
        可用占位符：
        <ul>
        <li>__\`<player_name>\`__ - 玩家名</li>
        <li>__\`<player_displayname>\`__ - 玩家显示名</li>
        </ul>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">API / 插件 友好</p>
        此功能对 API / 插件 友好。这意味着插件可以使用 \`PlayerJoinEvent\` 或 \`PlayerQuitEvent\` 的相关方法覆盖此配置项的消息。
        </div>`,
      join: {
        enabled: {
          desc: `玩家加入服务器时是否广播提示消息。`,
        },
        message: {
          desc: `玩家加入服务器时的提示消息。`,
        },
      },
      quit: {
        enabled: {
          desc: `玩家离开服务器时是否广播提示消息。`,
        },
        message: {
          desc: `玩家离开服务器时的提示消息。`,
        },
      },
    },
    "disable-world-data-saving": {
      worlds: {
        desc: `[TODO]此列表中的世界将跳过世界数据保存。<br>
          这些世界的区块 / 实体改动会一直保留在内存中，直到区块卸载或服务器重启，不会写入磁盘。<br>
          适用于战斗区域的改动不需要持久化保存的 PVP / 练习类服务器。`,
      },
    },
    gui: {
      theme: {
        desc: `[TODO]`,
      },
    },
    "including-5s-in-get-tps": {
      desc: `是否在 \`Bukkit#getTPS\` 和 \`Server#getTPS\` API 方法的返回结果中包含 5 秒 TPS 数据。<br>
        像 \`/tps\` 这样的命令一直会显示 5 秒 TPS 数据。<br>
        <ul>
        <li>如果设为 \`true\`，可以通过 \`getTPS\` 方法获取包含 4 个元素的 TPS 数组：\`[5s, 1m, 5m, 15m]\`。</li>
        <li>如果设为 \`false\`，可以通过 \`getTPS\` 方法获取包含 3 个元素的 TPS 数组：\`[1m, 5m, 15m]\`。</li>
        </ul>
        <br>
        <div class="tip custom-block">
        <p class="custom-block-title custom-block-title-default">再深入一些？</p>
        如果你的插件基于 Leaf API，或运行在 Leaf 上并通过反射获取 TPS，可以使用 \`Bukkit#getTPSIncluding5SecondAverage\` 方法来获取包含 5 秒 TPS 的数组 \`[5s, 1m, 5m, 15m]\`。<br>
        同时，你也可以使用 \`Bukkit#get5SecondTPSAverage\` 来获取 5 秒 TPS 的平均值（\`double\` 类型）。
        </div>`,
    },
    "last-tick-time-in-tps-command": {
      enabled: {
        desc: `是否在 \`/tps\` 命令中显示上一 tick 的耗时。<br>
          上一 tick 的耗时仅代表那一个 tick 的时间，因此通常不太有用。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td>-</td></tr>
          <tr><td><i>Paper 行为</i></td><td><code>false</code></td></tr>
          </table>`,
      },
      "add-oversleep": {
        desc: `是否将上一 tick 的超时部分添加到 \`/tps\` 命令中。<br>
          仅当下方的 \`enabled\` 为 \`true\` 时，此配置项才会生效。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td><td><i>原版</i></td></tr>
          <tr><td>-</td><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td></tr>
          </table>
          <table>
          <tr><td><b>基于目标的推荐值</b></td><td></td></tr>
          <tr><td><i>优化</i></td><td>-</td></tr>
          <tr><td><i>Paper 行为</i></td><td>-</td></tr>
          </table>`,
      },
    },
    "log-to-console": {
      __desc__: `是否将特定文本和事件记录到控制台和日志中。`,
      "chat-logging": {
        "empty-message-warning": {
          desc: `当玩家发送一个空的消息数据包时。<br>
            （这无害，通常是由于玩家的客户端版本过旧）
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
            </table>`,
        },
        "expired-message-warning": {
          desc: `当玩家的消息数据包已失效时。<br>
            （这无害，通常是由于玩家客户端的聊天有些不同步）
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
            </table>`,
        },
        "not-secure-marker": {
          desc: `是否在未签名的聊天消息前添加 [NOT SECURE] 标记。
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            </table>`,
        },
      },
      "invalid-statistics": {
        desc: `当加载玩家数据时，发现他们拥有已经不存在的统计数据。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "ignored-advancements": {
        desc: `当加载玩家数据时，发现他们拥有已经不存在的进度内容。<br>
          （这无害，通常是通常发生在服务器升级 MC 版本后）
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "set-block-in-far-chunk": {
        desc: `当玩家尝试与一个 *非常* 远的方块交互时。<br>
          （通常表明有黑客试图获取其他玩家位置信息，或正在使用黑客端）
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "unrecognized-recipes": {
        desc: `当加载玩家数据时，发现他们拥有已经不存在的配方书配方数据。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "legacy-material-initialization": {
        desc: `当加载一个非常旧的 Bukkit 插件时。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "null-id-disconnections": {
        desc: `当玩家在进服时没有发送有效的用户信息。<br>
          （通常表明有黑客试图通过占用服务器性能进行攻击）
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "player-login-locations": {
        desc: `是否在记录到控制台的玩家进服消息中包含玩家的坐标。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td>-</td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "invalid-legacy-text-component": {
        desc: `在 1.21.5 及更高版本中加载低版本物品数据时，是否记录无效的旧版物品文本组件信息。<br>
          <br>
          当您将服务器从低版本升级到 1.21.5 及更高版本时，您可能会在控制台中看到大量报错刷屏，例如：<br>
          \`MalformedJsonException: Use JsonReader.setStrictness(Strictness.LENIENT)...\`<br>
          由于某些原因，物品组件数据已成功解析并升级，但仍然会抛出这些报错。因此你可以安全地无视这些警告信息。
          <table>
          <tr><td></td><td><b>默认值</b></td><td></td></tr>
          <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
          <tr><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
          </table>`,
      },
      "plugin-library-loader": {
        downloads: {
          desc: `当插件的库加载器开始下载依赖库文件时。
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            </table>`,
        },
        "start-load-libraries-for-plugin": {
          desc: `当插件的库加载器开始为插件加载依赖库文件时。
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            </table>`,
        },
        "library-loaded": {
          desc: `当插件库的加载器完成依赖库文件加载时。
            <table>
            <tr><td></td><td><b>默认值</b></td><td></td></tr>
            <tr><td><b>推荐值&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</b></td><td><i>Leaf</i></td><td><i>Paper</i></td></tr>
            <tr><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            </table>`,
        },
      },
    },
    message: {
      "unknown-command": {
        desc: `未知命令提示，将在玩家执行未知的命令时向其发送。<br>
          该消息需要使用 [MiniMessage](https://docs.papermc.io/adventure/minimessage/format/) 格式。<br>
          如果设为 \`default\`，将使用原版的未知命令提示。<br>
          <br>
          可用占位符：
          <ul>
          <li>__\`<detail>\`__ - 未知命令的详细信息。</li>
          </ul>
          <br>
          <div class="tip custom-block">
          <p class="custom-block-title custom-block-title-default">API / 插件 友好</p>
          此功能对 API / 插件 友好。这意味着插件可以使用 \`UnknownCommandEvent#message\` 或 \`UnknownCommandEvent#setMessage\` 方法覆盖该消息内容。
          </div>`,
      },
    },
    rebrand: {
      "server-mod-name": {
        desc: `服务端核心名字。将显示在客户端的 F3 调试界面以及服务器 MOTD 中。`,
      },
      "server-gui-name": {
        desc: `服务端 GUI 控制台标题。如果在启动服务器时未添加 \`--nogui\` 启动参数，则会在核心自带的 GUI 控制台中显示该标题。`,
      },
    },
    "region-format": {
      __desc__: `Linear 是一种区域文件格式，它使用 [zstd 压缩](https://facebook.github.io/zstd/) 来替代 MC 原版使用的 zlib 压缩。该格式可节省约 50% 的磁盘空间，并提升区块加载/保存吞吐量，尤其适用于超大型世界存在 I/O 瓶颈的场景。<br>
        你可以使用 [Region Converter](https://github.com/MonnaiRealms/region_converter) 在 MC 原版 Anvil、Linear 和 Buffered Linear 等区域格式之间转换世界数据。<br>`,
      "format-name": {
        desc: `用于保存区块数据的区域格式。<br>
          <br>
          可用的区域格式：
          <table>
          <tr><th>格式</th><th>介绍</th></tr>
          <tr><td><code>MCA</code></td><td>标准 Minecraft ANVIL 格式，使用 zlib 压缩。</td></tr>
          <tr><td><code>B_LINEAR</code></td><td>Buffered Linear（简称 <code>blinear</code>）是由 [Luminol](https://github.com/LuminolMC/Luminol) 开发的区域格式，目前版本已迭代到 v3。与 Linear v2 相比，它使用基于交换文件（swap file）的设计取代了原 Linear 格式的内存缓冲区，从而降低内存占用并提高区块加载速度。</td></tr>
          <tr><td><code>LINEAR_V2</code></td><td>Linear v2 实现来源于 [Xymb](https://github.com/xymb-endcrystalme) 的 [Abomination](https://github.com/xymb-endcrystalme/Abomination)。它兼容 Linear v1 和 v2 区域格式。当加载 v1 格式的区域时，会自动转换为 v2 格式。</td></tr>
          </table>
          如果设为 \`MCA\`，此 \`region-format\` 配置项将被禁用。<br>
          <br>
          由于 Linear v2 存在诸多设计缺陷，并不适合生产环境，我们强烈建议使用 Buffered Linear。`,
      },
      "compress-level": {
        desc: `Linear 区域格式的压缩等级。
          <ul>
          <li>设为较高的等级（最高 \`22\`）时，可获得更高的压缩率，但会显著增加压缩所需的 CPU 负担。</li>
          <li>设为较低的等级时，压缩速度更快，但会占用更多磁盘空间。其中 \`1\` 为最快、最轻量的压缩等级。</li>
          </ul>`,
      },
      "io-thread-count": {
        desc: `Linear 区域格式使用的 I/O 工作线程数量。`,
      },
      "io-flush-delay": {
        desc: `在没有新的写入操作后，等待多久将数据刷新到区域文件。<br>
          （单位：毫秒）<br>
          <br>
          如果设为 \`-1\`，将使用以下默认值：
          <table>
          <tr><td><b>默认值</b></td><td></td></tr>
          <tr><td><i>B_LINEAR</i></td><td><code>3000</code></td></tr>
          <tr><td><i>LINEAR_V2</i></td><td><code>100</code></td></tr>
          </table>`,
      },
    },
    "remove-change-non-editable-sign-warning": {
      desc: `当玩家尝试编辑其无法编辑的告示牌时，是否在控制台打印警告信息。<br>
        该警告信息类似于：\`Player [...] just tried to change non-editable sign\`。<br>
        如果设为 \`true\`，可以防止某些情况下由玩家使用一些方法或其他原因导致的控制台刷屏。<br>
        <br>
        __⚡推荐值：\`true\`__`,
    },
    "remove-spigot-check-bungee-config": {
      desc: `是否允许玩家在后端服务器未开启 \`spigot.yml\` 中的 BungeeCord 模式的情况下，通过代理服务器进入后端服务器。<br>
        <br>
        <div class="warning custom-block">
        <p class="custom-block-title custom-block-title-default">警告</p>
        不建议修改此选项，除非你非常清楚自己在做什么。<br>
        并且该选项未来可能会被移除。
        </div>`,
    },
    "secure-seed": {
      enabled: {
        desc: `是否使用安全种子。<br>
          <br>
          安全种子会使用高安全性的密码学哈希函数，通过 1024 位种子来生成所有矿石和结构，而不是原版使用的 64 位种子。这可以从计算层面保护结构种子，使种子破解几乎不可能。<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">警告</p>
          安全种子将从根本上改变矿石与结构相对于原版的生成位置。<br>
          该选项仅作用于新生成的区块，因此如果你希望完整使用该功能，必须创建一个新世界。<br>
          一旦启用该配置项，便无法再切换回原版生成方式，除非你预生成整个世界，否则新生成的区块将出现地形割裂的问题。
          </div>`,
      },
    },
    sentry: {
      __desc__: `[Sentry](https://sentry.io/welcome/) 是一个应用程序监控服务，皆在更好地收集，记录，跟踪错误日志和相关信息，帮助服务器开发与运维更好地定位并修复问题。<br>
        <br>
        开启 Sentry 集成后，你无需再手动审计冗长的日志来定位错误。Sentry 可以收集服务器运行时发生的错误，并允许你在 Sentry 的 Web 面板中进行跟踪，帮助你更轻松、快速地定位并修复问题。<br>
        <br>
        请参阅 __[如何配置 Sentry](../how-to/setup-sentry)__ 以了解如何配置 Sentry，并获取下方 \`sentry.dsn\` 所需的 DSN 密钥。<br>`,
      dsn: {
        desc: `Sentry 的 DSN 密钥。<br>
          如果设为空 \`''\`，则将禁用 Sentry。`,
      },
      "log-level": {
        desc: `等于或高于该等级的日志将被记录。<br>
          可用的日志等级包括：\`"WARN"\`、\`"ERROR"\` 和 \`"FATAL"\`。`,
      },
      "only-log-thrown": {
        desc: `是否仅记录带有 Java \`Throwable\` 的日志。`,
      },
    },
    "vanilla-username-check": {
      "remove-all-check": {
        desc: `是否移除原版的用户名检查。这将允许玩家使用包括中文在内的所有字符作为用户名。<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          移除所有用户名校验是 __极度不安全且具有风险的行为，请自行承担风险！__
          </div>`,
      },
      "enforce-skull-validation": {
        desc: `是否强制校验头颅数据，以防止带有特殊字符的头颅导致客户端崩端 / 掉线。`,
      },
      "allow-old-players-join": {
        desc: `在配置的用户名正则规则发生更改后，是否允许老玩家加入服务器，即使其用户名不符合新的规则。<br>
          <br>
          <div class="warning custom-block">
          <p class="custom-block-title custom-block-title-default">实验性功能</p>
          对老玩家移除所有用户名校验是 __极度不安全且具有风险的行为，请自行承担风险！__
          </div>`,
      },
      "use-username-regex": {
        desc: `是否使用用户名正则表达式来校验用户名，仅允许玩家使用正则规定的字符作为玩家名。<br>
          该配置项与上方的 \`remove-all-check\` 不兼容，两者只能启用其中之一。`,
      },
      "username-regex": {
        desc: `用于定义用户名中允许字符的正则表达式。<br>
          <br>
          例如：
          <ul>
          <li>如果设为 \`^[a-zA-Z0-9_.]*$\`，则遵循原版行为，用户名中仅允许包含英文字符、数字、下划线（_）和句点（.）。</li>
          <li>如果设为 \`^[a-zA-Z0-9_.\\u4E00-\\u9FA5]*$\`，则正则表达式中的 \`\\u4E00-\\u9FA5\` 允许用户名中包含中文字符。</li>
          </ul>
          仅当上方的 \`use-username-regex\` 设为 \`true\` 时才会生效。`,
      },
    },
  },
}

export default zh
