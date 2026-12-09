# CK-WORM：功能历史与双向来源

记录族：`CK-HISTORY-20261208-01`；修订 2；2026-12-08。具体映射和来源版本见本仓 [history/lineage.json](history/lineage.json)，不依赖原工作区文件。正常安装、开发、部署和备份说明仍在 README.md、BACKUP.md 及既有项目文档。

## 归档反向入口

对应冻结归档记录 `CK-ARCHIVE-20261202`，来源单元 `CK-SRC-006`、`CK-SRC-007`。在归档内按归档编号 → 来源编号 → `CK-WORM` 查找本成果的当前提交、bundle 和校验记录。归档可迁移，固定编号不变。公开落点为 GitHub fork `fbrlkx5guIgZ/nicekids-worm` 的 `main`。

## 来自哪里，怎样处理

原件在私有冻结归档保留，工作副本按目录提取、按功能拆分/合组、推断无Git阶段，随后脱敏并补齐工程运行条件。公开成果不是所有原仓的普通 Git merge，也不是全体原始文件的原样复制。早期搬迁日志不完整；现在补证不冒充当时封存。

| 来源编号 | 脱敏来源目录 | 关系 | 提交对应 |
| --- | --- | --- | --- |
| CK-SRC-006 | `compass-kids-server` | reachable-history-and-recorded-disposition | 9 条历史对应；0 条阶段对应 |
| CK-SRC-007 | `nicekids-worm` | reachable-history-and-recorded-disposition | 3 条历史对应；0 条阶段对应 |

每条来源在 lineage.json 内绑定后补捕获的源HEAD/refs与旧目录指纹、处理结论、exact_history_matches 和 stage_matches。历史对应按提交 trailer 与源仓可达性核验，可能是共享祖先，不证明独占来源或整个工作树被复制；阶段对应按已有 provenance/处置表推断并限定置信度。没有直接 trailer 对应时，不能自动判为未整理，也不补造逐文件或精确提交归因。当前工作区后期开发、文档与工程修复见时间线，不归因给较早原件。

## 项目内容与演进

资源下载与索引/清理/数据规范 → 识别、处理和上传视频 → 新资源支持与维护布局 → 安全依赖、独立工具发现和快照接口。

下方列出基线内的全部功能及收尾提交，能从提交行为了解项目内容；lineage.json 同时保存原提交/功能组/重建标签证据。

## 完成与版本先后

功能和自包含审计基线：`3b346b84defa129609111dd22a341696cdfb39a5`。此前三个中间说明对象已在本轮按功能合并，不属于当前分支祖先，完整旧新映射见 lineage.json。本修订所属的单一文档提交是当前记录载体，其哈希通过 Git 取得，不在文件内预填包含自己的哈希。来源侧记录实际成果 HEAD、bundle及版本接续关系。

本批历史整理已完成，排除项有据；后续修订不意味着原批次从未完成。比较几份成果先看 record_family、revision、基线和祖先关系：后代可以继续修复，分叉可能互不包含，文件日期、目录版本号和提交数量不单独证明谁取代谁。历史再次改写必须另存旧新提交映射；prototype/superseded 候选只作为历史证据，不假定与本成果线性相接。

## 去向、保存范围与准确核验

规范父仓：[RzDy6GS9Pim3/nicekids-worm](https://github.com/RzDy6GS9Pim3/nicekids-worm)；因写权限丢失，实际发布落点为其 GitHub fork：[fbrlkx5guIgZ/nicekids-worm](https://github.com/fbrlkx5guIgZ/nicekids-worm) 的 `main`。2026-12-09 核验 HEAD：`77129d8e995abadfef8201f2e1fa7b6d54e373ec`。私有归档记录本地位置、成果 bundle、SHA-256 和核验时间；公开文档不存私有绝对路径。

原件私有保留；原始 bundle 保存源Git历史；成果仓库及成果 bundle 保存脱敏重建历史。bundle均不保证覆盖全部未提交/忽略文件、数据库或外部对象。副本是否独立备份、是否可跨机恢复另行核实。

拿到一份成果时，先对照记录族、来源编号及版本，再核验 content_baseline 与映射中的成果提交确实可达。源提交经过重建通常不再是成果的 Git 祖先，不能直接对源哈希做祖先测试便判为未合入。仅同名、代码相似或记录编号一致不能单独证明同一份成果；需要具体提交映射与来源版本证据共同支持。

## 完整性、使用边界与证据限制

功能历史覆盖和去向审计已完成；原始物理副本完整性是另一问题。后补的 refs/HEAD、目录指纹和状态计数不能保证合并当刻每个文件存在；HEAD不覆盖脏工作树/忽略文件，状态计数还包含后来增加的说明。不可读项不因功能覆盖通过而消失。无法证明的物理封存明确为未知，不重新冒充已验收。

原件可能含秘密，保持只读私有；本仓继续开发按正常项目文档进行，运行不得直接使用旧真实配置。已完成本地验证不等于已上线、已公开或已完成真实恢复。

## 基线提交的拓扑顺序

| 顺序 | 完整成果提交 | 功能或行为 |
| --- | --- | --- |
| 1 | `3c709b130d926a934b6308dbc1761691617145d1` | feat(worm): download lesson resources for offline use |
| 2 | `3f39cdc28f7fdeb5af60c23164a015b77d8fb636` | feat(worm): export lesson resources to local indexes |
| 3 | `788c8820a6db396ce2509462507218d23fcf738b` | feat(worm): remove unreferenced local resources |
| 4 | `9a80bb1a81e2593d9f53a12508b83bd3dcdbda80` | feat(worm): normalize resource database records |
| 5 | `2395912cb06127a227e301256201f2a42b4ddce8` | feat(worm): identify lesson video resources |
| 6 | `4a06f29c120be4e0149d665369095d668850f20d` | feat(worm): process and upload lesson videos |
| 7 | `d3e1e4ded8830f980850152e30ab59518d4f13a9` | feat(worm): localize the Compass Kids resource database |
| 8 | `a9d220dc77e3df86a9885eed0ff9b5dde40920d3` | feat(worm): support newly introduced lesson resources |
| 9 | `90355ca4fdea1833d6a703864f9ce5ebd04c7c93` | fix(worm): add missing video extensions during upload |
| 10 | `ad8a5abd4f3c72796b2ef9830e46c6da85b0aa3e` | build(worm): package the web API localization toolchain |
| 11 | `9f73dd45dbb6149732be1a222542e0293a0c4330` | feat(worm): configure database ports and report video progress |
| 12 | `b9124fb48d6f5cb2bf9c1f67e2d285e9e17dd427` | refactor(worm): move maintenance tools under utils |
| 13 | `c956742b3f917cd59840cc8a036bb63044ebd59d` | security(worm): restore the current sanitized runtime layout |
| 14 | `89e56ead55858f36268a4fc676707d3e10aa7ab4` | fix(worm): remove vulnerable and abandoned runtime dependencies |
| 15 | `a8e850c00195e11b87d9fd22f9e56e417bdf88e0` | build(worm): support independent setup and tool discovery |
| 16 | `bc7844c23cbeda132087a854f7e7d6ba4388ed34` | docs(ops): define stateless recovery procedure |
| 17 | `145676319bfdbca1742c7ce405ec8d7a795f92ee` | feat(ops): export and verify private task state |
| 18 | `cec4bc263241c2de6f93af73e84df87ea72e4191` | fix(ops): verify backup checksum index |
| 19 | `3b346b84defa129609111dd22a341696cdfb39a5` | feat(ops): restore task snapshots in isolation |
