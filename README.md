# Deep learning clicks · Mélytanulás kattan · 深度学习开窍

Interactive course: 16 deep learning architectures (1958–2023) following one cat, in **English, Hungarian and Chinese**.
Static HTML + JavaScript, no build step, no backend — works on GitHub Pages and straight from `file://`.

[English](#english) · [Magyar](#magyar) · [中文](#中文)

---

## English

### What it is
A self-study app that teaches 16 deep learning architectures — perceptron, MLP, CNN, ResNet, word embeddings, RNN, LSTM, GRU, seq2seq, attention, self-attention, Transformer, BERT, GPT, mixture of experts and Mamba — along six questions, following a photo of a cat and the sentence “the cat sat on the mat”.

- 20 lessons with interactive labs (a perceptron trained live with gradient descent, activation functions, convolution, vanishing gradients, ResNet skips, attention/softmax, causal masks, MoE routing, KV cache vs Mamba memory, and more)
- 104 self-check quiz questions, 67 flashcards, a timeline and a randomised 25-question final test
- Progress (quiz scores, opened lessons, known cards, best test score) is saved in the browser's `localStorage`
- Language switcher HU / EN / 中文; the choice is remembered, and the default follows the browser language

### Run locally
No installation needed. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

To publish on GitHub Pages: push the repository, then in *Settings → Pages* choose “Deploy from a branch”, branch `main`, folder `/ (root)`. The `.nojekyll` file is already included.

Optional smoke test (needs Python with Playwright and Chromium: `pip install playwright && playwright install chromium`):

```bash
python3 tests/smoke_test.py
```

### Project layout
- `index.html`, `style.css`, `app.js` — the app (plain ES5 JavaScript, no dependencies)
- `locales/hu.js`, `locales/en.js`, `locales/zh.js` — all UI text and course content per language
- `figures.js` — 49 inline SVG figures (7 animated) redrawn from the video and placed inside the lessons; captions and explanations live in `figs` in each locale file
- `tests/smoke_test.py` — headless check of every tab, lesson, lab, quiz and figure in all three languages

### Source note
The content is based on the transcript of an English-language YouTube video that presents 16 deep learning architectures (1958–2023) using a cat photo and the sentence “the cat sat on the mat”. Numbers quoted from the video are marked as such. Lab illustrations and a few derived figures are our own additions and are labelled in the app — notably, attributing the 8.75% error to the 20-layer ResNet is an inference from the transcript, and the 18,432 numbers-per-token / 40-token break-even in the Mamba lab is our own calculation from the video's figures.

**Figures.** Every figure is our own SVG redrawing of an on-screen graphic from the video, with its layout, labels and the numbers the video shows; where the video shows no value, the figure says it is illustrative. Each figure is labelled “Reconstructed from the video (mm:ss)” and links to that moment; each lesson shows the video section it covers and can load a YouTube player only when you click.

**Video source and attribution.**
- Title: “Give Me 1 Hour, I'll Make Deep Learning Click Forever”
- Channel: Zachary Huang (https://www.youtube.com/channel/UCfFEE8vgtFJITrQuLQFgucA)
- Link: https://www.youtube.com/watch?v=wbc-oxFFV9c

No video, audio or frame from the video is included in this repository — only our own redrawn figures, links with timestamps, and the lite click-to-load embed (youtube-nocookie.com). All rights to the video belong to its author. This app is an independent study aid and is not affiliated with the author. The timestamps were matched by hand and may be off by a few seconds.

### License
Code: MIT (see `LICENSE`). The course text is a study aid derived from the video transcript; the video itself belongs to its author.

---

## Magyar

### Mi ez?
Önálló tanulóalkalmazás 16 mélytanulási architektúráról — perceptron, MLP, CNN, ResNet, szóbeágyazás, RNN, LSTM, GRU, seq2seq, figyelem, önfigyelem, Transformer, BERT, GPT, szakértők keveréke és Mamba —, hat kérdés mentén, egy macskafotót és a „the cat sat on the mat” mondatot követve.

- 20 lecke interaktív laborokkal (élőben, gradiensereszkedéssel tanuló perceptron, aktivációs függvények, konvolúció, elhalványuló gradiens, ResNet-skip, figyelem/softmax, okozati maszk, MoE-útválasztás, KV-cache kontra Mamba-memória és még több)
- 104 önellenőrző kvízkérdés, 67 tanulókártya, idővonal és véletlenszerű, 25 kérdéses záróteszt
- A haladás (kvízpontok, megnyitott leckék, megtanult kártyák, legjobb tesztpont) a böngésző `localStorage`-ában tárolódik
- Nyelvváltó: HU / EN / 中文; a választást megjegyzi, alapértelmezésként a böngésző nyelvét követi

### Futtatás helyben
Telepítés nem kell. Nyisd meg az `index.html`-t a böngészőben, vagy szolgáld ki a mappát:

```bash
python3 -m http.server 8000
# majd nyisd meg: http://localhost:8000
```

GitHub Pages: töltsd fel a repót, majd a *Settings → Pages* alatt válaszd a „Deploy from a branch” lehetőséget, `main` ág, `/ (root)` mappa. A `.nojekyll` fájl már benne van.

Opcionális füstteszt (Python + Playwright + Chromium kell: `pip install playwright && playwright install chromium`):

```bash
python3 tests/smoke_test.py
```

### Forrás
A tartalom egy angol nyelvű YouTube-videó leiratán alapul, amely egy macskafotó és a „the cat sat on the mat” mondat segítségével mutat be 16 mélytanulási architektúrát (1958–2023). A videóból idézett számokat így jelöljük. A laborok illusztrációi és néhány származtatott szám saját kiegészítés, ezeket az alkalmazás jelöli — például a 8,75%-os hiba 20 rétegű ResNethez rendelése a leiratból levont következtetés, a Mamba-labor tokenenkénti 18 432 száma és a 40 tokenes egyenlőség pedig a videó adataiból végzett saját számítás.

**Ábrák.** Minden ábra a videó egy képernyőgrafikájának saját SVG-újrarajzolása, a videóban látható elrendezéssel, feliratokkal és számokkal; ahol a videó nem mutat értéket, az ábra jelzi, hogy szemléltető. Mindegyiken ott a „Rekonstrukció a videó alapján (mm:ss)” címke és egy link az adott pillanatra; minden lecke mutatja a lefedett videórészletet, és csak kattintásra tölt be YouTube-lejátszót.

**Videóforrás és forrásmegjelölés.**
- Cím: „Give Me 1 Hour, I'll Make Deep Learning Click Forever”
- Csatorna: Zachary Huang (https://www.youtube.com/channel/UCfFEE8vgtFJITrQuLQFgucA)
- Link: https://www.youtube.com/watch?v=wbc-oxFFV9c

A tárolóban nincs videó, hang vagy képkocka a videóból — csak a saját újrarajzolt ábráink, időbélyeges linkek és a könnyű, kattintásra betöltődő beágyazás (youtube-nocookie.com). A videó minden joga a szerzőjét illeti. Ez az alkalmazás független tanulási segédlet, nem áll kapcsolatban a szerzővel. Az időbélyegeket kézzel illesztettük, néhány másodpercet tévedhetnek.

### Licenc
Kód: MIT (lásd `LICENSE`). A tananyag szövege a videó leiratából készült tanulási segédlet; maga a videó a szerzőjéé.

---

## 中文

### 简介
一个自学应用，沿着六个问题，跟随一张猫的照片和句子 “the cat sat on the mat”，讲解 16 种深度学习架构：感知机、MLP（多层感知机）、CNN（卷积神经网络）、ResNet（残差网络）、词嵌入、RNN（循环神经网络）、LSTM、GRU、seq2seq、注意力机制、自注意力、Transformer、BERT、GPT、混合专家（MoE）和 Mamba。

- 20 节课，配有互动实验（用梯度下降实时训练的感知机、激活函数、卷积、梯度消失、ResNet 跳跃连接、注意力/softmax、因果掩码、MoE 路由、KV 缓存与 Mamba 记忆对比等）
- 104 道自测题、67 张闪卡、一条时间线，以及随机抽取的 25 题期末测试
- 学习进度（测验得分、已打开的课程、已掌握的卡片、期末测试最好成绩）保存在浏览器的 `localStorage` 中
- 语言切换：HU / EN / 中文；会记住你的选择，默认跟随浏览器语言

### 本地运行
无需安装。直接在浏览器中打开 `index.html`，或者在该文件夹中启动一个静态服务器：

```bash
python3 -m http.server 8000
# 然后打开 http://localhost:8000
```

发布到 GitHub Pages：推送仓库后，在 *Settings → Pages* 中选择 “Deploy from a branch”，分支 `main`，文件夹 `/ (root)`。仓库中已包含 `.nojekyll` 文件。

可选的冒烟测试（需要 Python、Playwright 和 Chromium：`pip install playwright && playwright install chromium`）：

```bash
python3 tests/smoke_test.py
```

### 来源说明
内容依据一段英文 YouTube 视频的文字稿。该视频借助一张猫的照片和句子 “the cat sat on the mat” 介绍了 16 种深度学习架构（1958–2023）。引自视频的数字均有标注。实验中的示意图和少数推导出的数字是我们自己的补充，并在应用中注明——特别是：把 8.75% 的错误率归给 20 层 ResNet 是根据文字稿做出的推断；Mamba 实验中每个词元 18,432 个数以及 40 个词元时相等，是我们根据视频数字自行计算的结果。

**图示。** 每幅图都是我们对视频中屏幕图形的 SVG 重绘，布局、标签和数字都与视频一致；视频没有给出数值的地方，图中会注明是示意值。每幅图都标有“根据视频重绘（mm:ss）”，并链接到对应时刻；每节课显示它所涵盖的视频片段，并且只有点击后才加载 YouTube 播放器。

**视频来源与署名。**
- 标题：《Give Me 1 Hour, I'll Make Deep Learning Click Forever》
- 频道：Zachary Huang（https://www.youtube.com/channel/UCfFEE8vgtFJITrQuLQFgucA）
- 链接：https://www.youtube.com/watch?v=wbc-oxFFV9c

本仓库不包含该视频的任何视频、音频或画面——只有我们自己重绘的图、带时间戳的链接和轻量的点击加载嵌入（youtube-nocookie.com）。视频的一切权利归其作者所有。本应用是独立的学习辅助工具，与作者无关。时间戳为手工匹配，可能有几秒误差。

### 许可证
代码：MIT（见 `LICENSE`）。课程文字是根据视频文字稿整理的学习辅助材料；视频本身归其作者所有。
