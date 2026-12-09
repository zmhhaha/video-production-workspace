# 正式视频制作工作区

本仓库供 video-service 的工作台和 Agent 共用。每个正式视频项目在 `projects/<project-id>/` 下有自己的目录，按项目 ID 查找。一个项目的多次制作或修订随同目录保留版本历史。

项目目录保存制作目标、分镜、镜头源码、渲染配置，以及素材和配音的版本清单。视频、录音等大文件可沿用 video-service 的产物存储，清单记录重建所需的产物身份和摘要。

## 可提交的案例输入

每个案例有一份创建项目请求和一份联合策划请求。项目请求的 `script` 字段放内容方向和参考要点。策划请求的 `brief` 写清观众及看完应理解的内容，`instruction` 保留确有要求的交付条件。Agent 据此起草剧本、旁白和分镜。

| 案例 | 创建项目请求 | 联合策划请求 | 对应的正式制作归档 |
| --- | --- | --- | --- |
| 阳光的八分二十秒 | [创建项目](cases/sunlight-travel-time/create-project.json) | [联合策划](cases/sunlight-travel-time/joint-plan.json) | [阳光传播](projects/93deeb84-f970-42e3-a910-c1c11203ef33/runs/47645f73-55cb-47f1-a61b-31111abfa338/workspace.json) |
| 雨停了，河为什么还在流？ | [创建项目](cases/river-after-rain/create-project.json) | [联合策划](cases/river-after-rain/joint-plan.json) | [地下水补给](projects/174f981e-3a0a-429e-81af-e9a646734f39/runs/3cc215f8-9ad1-4592-9744-ead1a0c6e666/workspace.json) |
| 一场雨怎样走到海里 | [创建项目](cases/rain-to-sea/create-project.json) | [联合策划](cases/rain-to-sea/joint-plan.json) | [流域与河口](projects/42cdbe72-fa7b-4834-99df-f4c4d7a7f969/runs/61776701-a16b-4d5c-adc9-06e24c2624d9/workspace.json) |

1. 将创建项目的 JSON 提交给 `POST /api/v1/projects`，保存返回的新项目 `id`。
2. 用 `GET /api/v1/projects/{project_id}` 读取该项目的 `revision`，填入联合策划请求的 `expected_revision`。文件中的 `1` 是新项目的起始修订号。
3. 将联合策划的 JSON 提交给 `POST /api/v1/projects/{project_id}/joint-plan`，并为这次提交指定新的 `Idempotency-Key`。同一次提交重试时复用原键和请求体。

上表把先前对照评测的三个案例整理成可用于重新策划的请求。对应的制作记录可用于回看原有方案、镜头和最终版本。
