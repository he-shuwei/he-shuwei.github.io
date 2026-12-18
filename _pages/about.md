---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

<div class="about-intro" markdown="1">

I am currently a Researcher at Baidu, focusing on **multimodal foundation models**, particularly **Large Audio Language Models (LALMs)**, **Vision-Language Models (VLMs)**, and **multimodal understanding**. My work spans cross-modal architecture design (such as sparse MoE alignment), multimodal data synthesis, and audio-visual reasoning. I am a core contributor to **ERNIE 5.0** and one of the lead authors of the open-source compact audio language model **Eureka-Audio**.

I received my master's degree from [Inner Mongolia University (内蒙古大学)](https://www.imu.edu.cn/) under the supervision of [Prof. Rui Liu](https://ttslr.github.io/), and have collaborated closely with [Prof. Haizhou Li](https://www.colips.org/~eleliha/) (CUHK-Shenzhen). My research has been published at leading AI conferences including **ACL**, **AAAI**, **ACM MM**, and **ICASSP**, and my master's thesis was selected for the **2026 CIE Computer Society Master's Thesis Incentive Program** (2 selected nationwide). <a href='https://scholar.google.com/citations?user=nikCmlkAAAAJ'><i class="fas fa-graduation-cap"></i> Google Scholar</a>

I am always open to research collaborations, technical exchanges, and exciting new opportunities—feel free to reach out at **shuwei_he@163.com**.

</div>

<div class="research-tags">
  <span class="tag">Multimodal Foundation Model</span>
  <span class="tag">Large Audio Language Model</span>
  <span class="tag">Vision-Language Model</span>
  <span class="tag">Multimodal Understanding</span>
</div>


# 🔥 News
<div class="news-scroll" markdown="1">
- *2026.12* 🏆 My master's thesis was selected for the **2026 CIE Computer Society Master's Thesis Incentive Program (中国电子学会计算机分会硕士学位论文激励计划)** — one of only **2** master's theses selected nationwide ([Report](https://mp.weixin.qq.com/s/O9Sff6WC2DMjnH3EsruaBw)).
- *2026.11* 🎉 Our paper **Janus-Talker** was accepted by **AAAI 2027**.
- *2026.07* 💼 Joined **Baidu** as a full-time Researcher.
- *2026.07* 🎉 Our paper **FacialTalker** was accepted by **ACM MM 2026**.
- *2026.04* 🎉 Two papers (**MoE Adapter** and **CORD**) were accepted by **Findings of ACL 2026**.
- *2026.02* 🚀 Open-sourced **Eureka-Audio**, a lightweight large audio understanding model. With only 1.7B parameters, it outperforms several significantly larger models. The preprint is now available on **arXiv** <img class="news-icon" src="/images/icon-arxiv.png" alt="arXiv">.
- *2026.01* ⭐ Participated in the core development of Baidu's **ERNIE 5.0 (文心一言)** <img class="news-icon" src="/images/icon-ernie.png" alt="ERNIE"> and was listed as a contributor in the official technical report.
- *2025.12* 🎊 Awarded the **National Scholarship (研究生国家奖学金)** during my master’s studies.
- *2025.12* 🎊 Academic **Scholarship** during my master’s studies **(研究生学业奖学金)**.
- *2025.08* 💼 Received an official offer from the **Baidu ERNIE Team (文心一言)** <img class="news-icon" src="/images/icon-ernie.png" alt="ERNIE">.
- *2025.02* 💼 Joined the **Baidu ERNIE Foundation Model Team (文心一言)** <img class="news-icon" src="/images/icon-ernie.png" alt="ERNIE"> as a Large Model Algorithm Intern.
- *2024.12* 🎉 Our paper **MS<sup>2</sup>KU-VTTS** was accepted by **ICASSP 2025** <img class="news-icon" src="/images/icon-icassp-2025.png" alt="ICASSP 2025">.
- *2024.12* 🎉 Our paper **M<sup>2</sup>SE-VTTS** was accepted by **AAAI 2025** <img class="news-icon" src="/images/icon-aaai-2025.png" alt="AAAI 2025">.
- *2023.12* 🎊 Academic **Scholarship** during my master’s studies **(研究生学业奖学金)**.
</div>

# 📝 Publications

<div class="pub-filter-container">
  <input type="text" id="pub-search" class="pub-search-input" placeholder="Filter by title, venue, or author..." autocomplete="off">
  <span class="pub-search-count"></span>
  <button type="button" class="pub-search-clear" aria-label="Clear search">&times;</button>
</div>

### Representative Work

<div class='paper-box'><div class='paper-box-image'><div><a class='paper-zoom' href='/images/eureka-audio.png' title='Eureka-Audio'><img src='/images/eureka-audio.png' alt="Eureka-Audio" width="1214" height="472" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">
<div class="paper-venue"><span class="pub-badge">Technical Report</span></div>

[Eureka-Audio: Triggering Audio Intelligence in Compact Language Models](https://arxiv.org/abs/2602.13954)

Dan Zhang\*, Yishu Lei\*, Jing Hu\*, **Shuwei He**\*, Songhe Deng, Xianlong Luo, Danxiang Zhu, Shikun Feng, Rui Liu, Jingzhou He, Yu Sun, Hua Wu, Haifeng Wang (\* Equal Contribution / \* 共同一作)

<div class="pub-links">
  <a class="pub-btn" href="https://arxiv.org/abs/2602.13954"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
  <a class="pub-btn" href="https://github.com/Alittleegg/Eureka-Audio"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
</div>

- This paper introduces Eureka-Audio, a compact 1.7-billion-parameter audio language model that utilizes a sparsely activated Mixture-of-Experts adapter and a novel data synthesis pipeline called DataFlux to achieve competitive audio understanding and significantly faster inference speeds compared to much larger baseline models.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><a class='paper-zoom' href='/images/moe-adapter.png' title='MoE Adapter'><img src='/images/moe-adapter.png' alt="MoE Adapter" width="2700" height="1730" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">
<div class="paper-venue"><span class="pub-badge">Findings of ACL 2026</span></div>

[MoE Adapter for Large Audio Language Models: Sparsity, Disentanglement, and Gradient-Conflict-Free](https://arxiv.org/abs/2601.02967)

Yishu Lei\*, **Shuwei He**\*, Jing Hu, Dan Zhang, Xianlong Luo, Danxiang Zhu, Shikun Feng, Rui Liu, Jingzhou He, Yu Sun, Hua Wu, Haifeng Wang (\* Equal Contribution / \* 共同一作)

<div class="pub-links">
  <a class="pub-btn" href="https://arxiv.org/abs/2601.02967"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
  <a class="pub-btn" href="https://github.com/Alittleegg/Eureka-Audio"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
</div>

- This paper introduces the MoE-Adapter, a sparse Mixture-of-Experts architecture designed to mitigate gradient conflicts in Large Audio Language Models by dynamically routing heterogeneous acoustic inputs to specialized experts, effectively disentangling speech, music, and sound for superior cross-modal alignment.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><a class='paper-zoom' href='/images/m2se-vtts.png' title='M2SE-VTTS'><img src='/images/m2se-vtts.png' alt="M2SE-VTTS" width="1760" height="678" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">
<div class="paper-venue"><span class="pub-badge">AAAI 2025</span></div>

[Multi-modal and Multi-scale Spatial Environment Understanding for Immersive Visual Text-to-Speech](https://arxiv.org/abs/2412.11409)

Rui Liu<sup>†</sup>, **Shuwei He**, Yifan Hu, Haizhou Li (<sup>†</sup> Corresponding Author / 通讯作者, **Shuwei He** is the first student author / **何树伟**为导师外学生一作)

<div class="pub-links">
  <a class="pub-btn" href="https://arxiv.org/abs/2412.11409"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
  <a class="pub-btn" href="https://github.com/he-shuwei/M2SE-VTTS"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
</div>

- This paper introduces M<sup>2</sup>SE-VTTS, an innovative multi-modal and multi-scale framework that integrates RGB and depth images with environment captions to effectively model local and global spatial contexts for synthesizing immersive reverberant speech.
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><a class='paper-zoom' href='/images/ms2ku-vtts.png' title='MS2KU-VTTS'><img src='/images/ms2ku-vtts.png' alt="MS2KU-VTTS" width="2068" height="874" loading="lazy"></a></div></div>
<div class='paper-box-text' markdown="1">
<div class="paper-venue"><span class="pub-badge">ICASSP 2025</span></div>

[Multi-Source Spatial Knowledge Understanding for Immersive Visual Text-to-Speech](https://arxiv.org/abs/2410.14101)

**Shuwei He** (First Author / 第一作者), Rui Liu

<div class="pub-links">
  <a class="pub-btn" href="https://arxiv.org/abs/2410.14101"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
  <a class="pub-btn" href="https://github.com/he-shuwei/MS2KU-VTTS"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
</div>

- This paper introduces MS<sup>2</sup>KU-VTTS, a novel framework that dynamically integrates multi-source spatial knowledge—such as RGB images, depth data, speaker positions, and semantic captions—to generate immersive, environment-matched reverberant speech.
</div>
</div>

### More Publications

<div class="pub-list" markdown="1">
- <span class="pub-badge">AAAI 2027</span> [Janus-Talker: Dual-Route Affective-Cognitive Empathy Understanding for Conversational Speech Synthesis](https://arxiv.org/abs/2612.09697), Zhenqi Jia, Yuan Zhao, Yifan Hu, **Shuwei He**, Rui Liu, Haizhou Li
- <span class="pub-badge">ACM MM 2026</span> [Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis](https://arxiv.org/abs/2607.24430), Yifan Hu, **Shuwei He**, Rui Liu, Haizhou Li
- <span class="pub-badge">arXiv 2026</span> [CodecCap: High-Fidelity Codec-Inspired Residual Modeling for Dense Video Captioning](https://arxiv.org/abs/2605.26967), Zihan Lin\*, Songhe Deng\*, **Shuwei He**\*, Danxiang Zhu, Dan Zhang, Yishu Lei, Xianlong Luo, Shikun Feng, Rui Liu (\* Equal Contribution / \* 共同一作)
- <span class="pub-badge">Findings of ACL 2026</span> [CORD: Bridging the Audio-Text Reasoning Gap via Weighted On-policy Cross-modal Distillation](https://arxiv.org/abs/2601.16547), Jing Hu, Danxiang Zhu, Xianlong Luo, Dan Zhang, **Shuwei He**, Yishu Lei, Haitao Zheng, Shikun Feng, Jingzhou He, Yu Sun, Hua Wu, Haifeng Wang
- <span class="pub-badge">Technical Report</span> [ERNIE 5.0 Technical Report](https://arxiv.org/abs/2602.04705), ERNIE Team, Baidu (**Shuwei He** as Core Contributor / **何树伟**为核心参与者)
</div>

# 🎖 Honors and Awards
<div class="timeline" markdown="1">
- *2026.12* [CIE Computer Society Master's Thesis Incentive Program (中国电子学会计算机分会硕士学位论文激励计划)](https://mp.weixin.qq.com/s/O9Sff6WC2DMjnH3EsruaBw), 2 selected nationwide
- *2025.12* National Scholarship for Graduate Students (研究生国家奖学金)
- *2025.12* Academic Scholarship for Graduate Students (研究生学业奖学金)
- *2023.12* Academic Scholarship for Graduate Students (研究生学业奖学金)
- *2021.12* National Scholarship for Undergraduate Students (本科生国家奖学金)
</div>

# 💻 Experience
<div class="timeline" markdown="1">
- *2026.07 - Present* Researcher, [Baidu](https://www.baidu.com/), Shenzhen, China.
- *2025.02 - 2026.01* Algorithm Intern, [Baidu ERNIE Bot (文心一言)](https://yiyan.baidu.com/), China.
</div>
