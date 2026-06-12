// PresentAI Core Logic Engine

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('generator-form');
    const toggleDebate = document.getElementById('toggle-debate');
    const debateFields = document.getElementById('debate-fields');
    const btnSubmit = document.getElementById('btn-submit');
    const welcomeView = document.getElementById('welcome-view');
    const loadingView = document.getElementById('loading-view');
    const resultsView = document.getElementById('results-view');
    const statusBadge = document.getElementById('status-badge');
    
    // Inputs
    const inputTopic = document.getElementById('input-topic');
    const inputTitle = document.getElementById('input-title');
    const inputPurpose = document.getElementById('input-purpose');
    const inputCore = document.getElementById('input-core');
    const inputPros = document.getElementById('input-pros');
    const inputCons = document.getElementById('input-cons');
    const inputReferences = document.getElementById('input-references');
    const selectTime = document.getElementById('select-time');
    const selectLang = document.getElementById('select-lang');
    const selectTone = document.getElementById('select-tone');
    
    // Quick Topic Buttons
    const quickTopicButtons = document.querySelectorAll('.btn-quick-topic');

    // Outputs
    const summaryOutline = document.getElementById('summary-outline');
    const metricTime = document.getElementById('metric-time');
    const metricChars = document.getElementById('metric-chars');
    const metricSpeed = document.getElementById('metric-speed');
    const metricSlides = document.getElementById('metric-slides');
    const scriptPacingViewer = document.getElementById('script-pacing-viewer');
    const pptOutlineContainer = document.getElementById('ppt-outline-container');
    const debateListPros = document.getElementById('debate-list-pros');
    const debateListCons = document.getElementById('debate-list-cons');
    const debateSummaryCard = document.getElementById('debate-summary-card');
    const qaContainer = document.getElementById('qa-container');
    
    // Control Buttons
    const btnCopyScript = document.getElementById('btn-copy-script');
    const btnDownloadScript = document.getElementById('btn-download-script');
    const btnCopyPpt = document.getElementById('btn-copy-ppt');
    const btnDownloadPpt = document.getElementById('btn-download-ppt');
    const btnCopyQa = document.getElementById('btn-copy-qa');
    const btnPacerPlay = document.getElementById('btn-pacer-play');
    const pacerTimerDisplay = document.getElementById('pacer-timer-display');

    // Speech Pacing Practice state variables
    let timerInterval = null;
    let timerSeconds = 0;
    let timerTotalSeconds = 0;
    let isPlaying = false;
    let sectionTimes = []; // { element: HTMLElement, start: number, end: number }

    // Multi-Language localization dictionary
    const localizations = {
        ko: {
            introduction: "도입부",
            body: "본론",
            conclusion: "결론",
            pro: "찬성 / 긍정적 측면",
            con: "반대 / 부정적 측면",
            reference: "참고 자료",
            sec: "초",
            min: "분",
            wordCount: "약 {num}자",
            slides: "{num} 장표",
            speedNormal: "보통 (300자/분)",
            alertCopy: "클립보드에 복사되었습니다!",
            qaLabel: "예상 Q&A",
            pacerPlay: "연습 타이머 시작",
            pacerPause: "연습 타이머 일시정지"
        },
        en: {
            introduction: "Introduction",
            body: "Main Body",
            conclusion: "Conclusion",
            pro: "Pros / Positive Aspect",
            con: "Cons / Negative Aspect",
            reference: "References",
            sec: "sec",
            min: "min",
            wordCount: "approx. {num} words",
            slides: "{num} Slides",
            speedNormal: "Normal (130 wpm)",
            alertCopy: "Copied to clipboard!",
            qaLabel: "Expected Q&A",
            pacerPlay: "Start Practice Timer",
            pacerPause: "Pause Practice Timer"
        },
        zh: {
            introduction: "导入部 (Introduction)",
            body: "正文 (Body)",
            conclusion: "结论 (Conclusion)",
            pro: "赞成 / 积极方面",
            con: "反对 / 消极方面",
            reference: "参考资料",
            sec: "秒",
            min: "分",
            wordCount: "约 {num} 字",
            slides: "{num} 张幻灯片",
            speedNormal: "标准 (220字/分钟)",
            alertCopy: "已成功复制到剪贴板！",
            qaLabel: "预期问答 Q&A",
            pacerPlay: "开始演练计时器",
            pacerPause: "暂停演练计时器"
        }
    };

    // Toggle debate fields
    toggleDebate.addEventListener('change', () => {
        if (toggleDebate.checked) {
            debateFields.classList.add('open');
        } else {
            debateFields.classList.remove('open');
        }
    });

    // Quick Topic Selector Click Action
    quickTopicButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            quickTopicButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            inputTopic.value = btn.dataset.topic;
            inputTitle.value = btn.dataset.title;
            inputPurpose.value = btn.dataset.purpose;
            inputCore.value = btn.dataset.core;
            inputPros.value = btn.dataset.pros;
            inputCons.value = btn.dataset.cons;
            
            showToast("추천 주제 데이터가 로드되었습니다.");
        });
    });

    // Tab switcher logic
    const tabs = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const targetPane = document.getElementById(tab.dataset.tab);
            targetPane.classList.add('active');
        });
    });

    // Toast Alert system
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `✨ <span>${message}</span>`;
        document.getElementById('toast-container').appendChild(toast);
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Submit form handler
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        btnSubmit.disabled = true;
        btnSubmit.querySelector('.btn-text').textContent = '분석 및 생성 중...';
        btnSubmit.querySelector('.btn-spinner').classList.remove('hidden');
        
        welcomeView.classList.add('hidden');
        resultsView.classList.add('hidden');
        loadingView.classList.remove('hidden');
        
        statusBadge.textContent = '생성 중...';
        statusBadge.className = 'status-badge active';

        // Timer reset
        resetTimer();

        // Simulate AI thinking and building
        setTimeout(() => {
            generatePresentationData();
            
            loadingView.classList.add('hidden');
            resultsView.classList.remove('hidden');
            
            btnSubmit.disabled = false;
            btnSubmit.querySelector('.btn-text').textContent = '발표문 자동 작성하기';
            btnSubmit.querySelector('.btn-spinner').classList.add('hidden');
            
            statusBadge.textContent = '생성 완료';
            statusBadge.className = 'status-badge active';
            
            showToast("AI 발표 자료가 성공적으로 완성되었습니다!");
        }, 1500);
    });

    // Generator function
    function generatePresentationData() {
        const topic = inputTopic.value;
        const title = inputTitle.value || `[발표] ${topic}`;
        const purpose = inputPurpose.value || `${topic}에 대한 정보를 전달하고 이해를 돕기 위함`;
        const core = inputCore.value;
        const pros = inputPros.value || "해당 분야 활성화, 긍정적 시너지 효과";
        const cons = inputCons.value || "자원의 과다 소모, 부작용 및 마찰 발생";
        const ref = inputReferences.value || "인터넷 검색 데이터 및 통계 자료";
        const timeLimit = parseInt(selectTime.value);
        const lang = selectLang.value;
        const tone = selectTone.value;

        const locale = localizations[lang];
        
        // Calculate words limit based on time configuration (approx. 300 KO chars, 130 EN words per min)
        let totalCharCount = lang === 'en' ? timeLimit * 130 : timeLimit * 300;
        let slideCount = timeLimit === 3 ? 4 : (timeLimit === 5 ? 6 : 10);
        
        metricTime.textContent = `${timeLimit}분 00초`;
        metricChars.textContent = locale.wordCount.replace('{num}', totalCharCount);
        metricSpeed.textContent = locale.speedNormal;
        metricSlides.textContent = locale.slides.replace('{num}', slideCount);

        // Render Summary
        summaryOutline.innerHTML = `
            <li><strong>주제:</strong> ${topic}</li>
            <li><strong>제목:</strong> ${title}</li>
            <li><strong>발표 목적:</strong> ${purpose}</li>
            <li><strong>핵심 내용:</strong> ${core}</li>
            <li><strong>설정 톤앤매너:</strong> ${selectTone.options[selectTone.selectedIndex].text}</li>
        `;

        // Render Pros & Cons
        debateListPros.innerHTML = pros.split(',').map(p => `<li>${p.trim()}</li>`).join('');
        debateListCons.innerHTML = cons.split(',').map(c => `<li>${c.trim()}</li>`).join('');
        
        const debateSummaryTexts = {
            ko: `본 발표는 찬성측의 "${pros}"라는 강점과 반대측의 "${cons}"라는 한계를 입체적으로 비교 분석하여, 일방적인 주장보다는 균형 잡힌 시각에서 합리적인 대안을 청중에게 제시하고자 구성되었습니다.`,
            en: `This presentation is structured to balance the pros ("${pros}") against the cons ("${cons}"), offering a well-rounded and objective view rather than a biased perspective.`,
            zh: `本演讲旨在平衡分析赞成方（"${pros}"）和反对方（"${cons}"）的观点，以客观、理性的角度向听众展示综合性对策。`
        };
        debateSummaryCard.textContent = debateSummaryTexts[lang];

        // Core dynamic generation logic
        const scriptData = getDynamicScript(topic, title, purpose, core, pros, cons, ref, timeLimit, lang, tone);
        
        // Render Script sections & set timing guidelines
        let htmlScript = '';
        sectionTimes = [];
        let accumulatedSeconds = 0;
        
        scriptData.sections.forEach((sec, idx) => {
            const duration = Math.round(timeLimit * 60 * sec.ratio);
            const startStr = formatTime(accumulatedSeconds);
            const endStr = formatTime(accumulatedSeconds + duration);
            
            htmlScript += `
                <div class="script-section" id="sec-${idx}" data-start="${accumulatedSeconds}" data-end="${accumulatedSeconds + duration}">
                    <div class="section-tag">
                        <span>[슬라이드 ${idx + 1}] ${sec.title}</span>
                        <span class="section-time-marker">⏱️ ${startStr} ~ ${endStr} (${duration}${locale.sec})</span>
                    </div>
                    <div class="section-body">${sec.content}</div>
                    <div class="action-tip">💡 Tip: ${sec.tip}</div>
                </div>
            `;
            
            accumulatedSeconds += duration;
        });
        
        scriptPacingViewer.innerHTML = htmlScript;
        timerTotalSeconds = timeLimit * 60;
        pacerTimerDisplay.textContent = `00:00 / ${formatTime(timerTotalSeconds)}`;

        // PPT Slides outline render
        let htmlPpt = '';
        scriptData.sections.forEach((sec, idx) => {
            htmlPpt += `
                <div class="ppt-slide-card">
                    <span class="slide-num">0${idx + 1}</span>
                    <h4 class="slide-title">Slide ${idx + 1}: ${sec.title}</h4>
                    <ul class="slide-bullets">
                        ${sec.bullets.map(b => `<li>📌 ${b}</li>`).join('')}
                    </ul>
                    <div class="slide-tip">🖥️ 장표 추천 비주얼: ${sec.visual}</div>
                </div>
            `;
        });
        pptOutlineContainer.innerHTML = htmlPpt;

        // Q&A render
        let htmlQa = '';
        scriptData.qa.forEach((qa, idx) => {
            htmlQa += `
                <div class="qa-card">
                    <div class="qa-question" onclick="this.parentElement.classList.toggle('open')">Q${idx + 1}: ${qa.q}</div>
                    <div class="qa-answer">A: ${qa.a}</div>
                </div>
            `;
        });
        qaContainer.innerHTML = htmlQa;
    }

    // Dynamic Database Content Templates
    function getDynamicScript(topic, title, purpose, core, pros, cons, ref, timeLimit, lang, tone) {
        // Dynamic content structure returned
        let sections = [];
        let qa = [];
        
        // Multi-Language script generator engine
        if (lang === 'en') {
            sections = [
                {
                    title: "Opening & Title",
                    ratio: 0.15,
                    content: `Hello, everyone. Thank you for being here today. My name is [Your Name], and today I would like to speak about "${topic}", specifically focusing on "${title}". The purpose of today's presentation is to "${purpose}". Let us begin by reflecting on the core concept: "${core}".`,
                    tip: "Make eye contact with the audience and speak at a steady pace.",
                    bullets: ["Title: " + title, "Presenter: [Your Name]", "Purpose: " + purpose],
                    visual: "High-quality banner image representing " + topic
                },
                {
                    title: "Status Quo & Problems",
                    ratio: 0.25,
                    content: `To understand the significance, we must first look at the current state of "${topic}". Currently, we face key challenges: "${core}". Many people overlook this, but the impact is real. Especially in modern universities and society, these issues trigger negative trends, requiring our urgent attention.`,
                    tip: "Emphasize key problem keywords with a lower tone.",
                    bullets: ["Current Situation", "Main Problems: " + core, "Social Impact"],
                    visual: "Bar graph or trend chart representing the problem statistics"
                },
                {
                    title: "Analyzing Pros & Cons",
                    ratio: 0.3,
                    content: `Now let's examine the balanced perspectives. On one hand, there are clear benefits: "${pros}". These benefits cannot be ignored as they represent progress. On the other hand, we must acknowledge critical drawbacks: "${cons}". Balancing these two sides is essential for a realistic consensus.`,
                    tip: "Use hand gestures to visually separate pros and cons.",
                    bullets: ["Pros: " + pros, "Cons: " + cons, "Balanced Perspective"],
                    visual: "Split screen card showing Pros vs Cons side-by-side"
                },
                {
                    title: "Proposed Solutions",
                    ratio: 0.2,
                    content: `How do we address these challenges? Based on "${ref}", I propose a multi-faceted approach. First, we need structured policies to enhance "${pros}" while mitigating "${cons}". Second, individual awareness and academic support are critical to drive long-term sustainability.`,
                    tip: "Adopt a confident, persuasive tone.",
                    bullets: ["Policy Solutions", "Individual Actions", "Reference-based model (" + ref + ")"],
                    visual: "Step-by-step flowchart or action plan diagram"
                },
                {
                    title: "Conclusion & Closing",
                    ratio: 0.1,
                    content: `In conclusion, "${topic}" is not just a simple issue but a complex paradigm we must navigate. I hope today's talk shed light on "${purpose}". Thank you very much for your time, and I am now ready to take any questions.`,
                    tip: "Lower your speed slightly and give a warm smile.",
                    bullets: ["Key Takeaways", "Concluding Message", "Q&A Session"],
                    visual: "A summary slide with key contact info or a memorable quote"
                }
            ];
            
            qa = [
                {
                    q: `What is the most immediate action we can take regarding ${topic}?`,
                    a: `The first step is raising awareness on "${core}" and setting clear baseline metrics to manage the negative impacts.`
                },
                {
                    q: `You mentioned "${cons}". How do we minimize this drawback specifically?`,
                    a: `We can minimize it through systematic regulation and proactive education, drawing references from "${ref}".`
                }
            ];
        } else if (lang === 'zh') {
            sections = [
                {
                    title: "导入部 & 题目",
                    ratio: 0.15,
                    content: `大家好，我是今天的演讲人。今天我演讲的主题是关于“${topic}”，题目为“${title}”。今天演讲的主要目的是“${purpose}”。首先，让我们思考一个核心概念：“${core}”。`,
                    tip: "注意眼神接触，用温和自信的声音开始。",
                    bullets: ["题目: " + title, "演讲人: [您的名字]", "目的: " + purpose],
                    visual: "展示与主题相关的高清背景图片"
                },
                {
                    title: "现状与主要挑战",
                    ratio: 0.25,
                    content: `首先我们来看看“${topic}”的现状。目前，我们面临着重要的挑战，主要是：“${core}”。这对于我们大学生以及整个社会都有深远的影响，不可忽视。`,
                    tip: "强调数据和事实，语气要沉稳。",
                    bullets: ["当前现状", "核心问题: " + core, "对社会和大学生的影响"],
                    visual: "现状统计图表或词云图"
                },
                {
                    title: "利弊/赞反观点分析",
                    ratio: 0.3,
                    content: `接下来让我们辩证地看一下这个问题。赞成或积极的一面在于：“${pros}”。然而，我们也不能忽略消极或反对的一面，即：“${cons}”。我们需要在这两者之间找到平衡。`,
                    tip: "清晰陈述对立观点，展现客观学术态度。",
                    bullets: ["积极的一面（利）: " + pros, "消极的一面（弊）: " + cons],
                    visual: "利弊对比表格或对称结构卡片"
                },
                {
                    title: "对策与建议",
                    ratio: 0.2,
                    content: `针对这些利弊，参考“${ref}”等数据，我建议我们应该：第一，推广优势，第二，通过制度化约束来减少劣势。只有多管齐下，才能实现可持续发展。`,
                    tip: "展现解决问题的决心，眼神要坚定。",
                    bullets: ["宏观对策", "微观个人行动", "参考依据: " + ref],
                    visual: "流程图或递进式逻辑图"
                },
                {
                    title: "总结与致谢",
                    ratio: 0.1,
                    content: `最后总结一下，关于“${topic}”，我们的目标是“${purpose}”。感谢大家的聆听，接下来进入问答环节。`,
                    tip: "微微鞠躬致谢，语气保持亲切。",
                    bullets: ["核心结论", "寄语", "Q&A"],
                    visual: "谢谢聆听（Thank You）页面"
                }
            ];
            
            qa = [
                {
                    q: `针对“${topic}”，最难解决的核心痛点是什么？`,
                    a: `主要是如何在保障“${pros}”的同时，有效遏制“${cons}”带来的负面效应，这需要长期调和。`
                },
                {
                    q: `您所引用的“${ref}”的权威性如何？`,
                    a: `该数据来源于行业主流统计和学术研究，具有较高的客观参考价值。`
                }
            ];
        } else {
            // Default Korean
            sections = [
                {
                    title: "도입부 및 주제 소개",
                    ratio: 0.15,
                    content: `안녕하십니까. 오늘 발표를 맡은 [이름/학번]입니다. 오늘 제가 발표할 주제는 "${topic}"이며, 발표 제목은 "${title}"입니다. 오늘 발표의 목적은 "${purpose}"에 있습니다. 여러분은 "${core}"에 대해 얼마나 깊이 생각해보셨습니까? 지금부터 본격적인 발표를 시작하겠습니다.`,
                    tip: "청중과 가벼운 아이컨택을 나누며 신뢰감을 주는 명확한 목소리로 발화하세요.",
                    bullets: ["발표 제목: " + title, "발표 목적: " + purpose, "핵심 화두 제시: " + core],
                    visual: "주제를 형상화하는 강렬한 타이틀 이미지와 발표자 소개"
                },
                {
                    title: "현황 분석 및 문제 제기",
                    ratio: 0.25,
                    content: `우선 "${topic}"의 현 상태를 살펴볼 필요가 있습니다. 현재 가장 큰 문제는 "${core}"입니다. 이는 단순히 일시적인 현상이 아니라, 대학생 사회와 일상 전반에 걸쳐 심각한 영향을 미치고 있습니다. 관련 데이터와 연구에서도 이 문제의 시급성이 반복해서 지적되고 있습니다.`,
                    tip: "문제점을 강조할 때는 조금 더 엄숙하고 단호한 어조를 띄는 것이 좋습니다.",
                    bullets: ["현황 및 실태", "주요 문제점: " + core, "해결의 시급성"],
                    visual: "주요 실태를 보여주는 통계 그래프 혹은 핵심 키워드 인포그래픽"
                },
                {
                    title: "찬성 및 반대 의견 분석 (Pros & Cons)",
                    ratio: 0.3,
                    content: `이 주제는 이해관계에 따라 다양한 관점이 존재합니다. 먼저 긍정적이거나 찬성하는 입장에서는 "${pros}"라는 점을 강조합니다. 이는 확실한 이점입니다. 반면, 우려하거나 반대하는 입장에서는 "${cons}"라는 심각한 부작용을 지적하고 있습니다. 우리는 이 두 가지 관점을 조화롭게 해석해야 합니다.`,
                    tip: "찬성과 반대의 의견을 교차 제시할 때 목소리의 높낮이와 제스처를 다르게 활용하세요.",
                    bullets: ["찬성/긍정: " + pros, "반대/우려: " + cons, "이해관계 분석"],
                    visual: "좌우 대칭 형태의 찬/반 핵심 의견 대비 카드"
                },
                {
                    title: "대안 제시 및 실행 전략",
                    ratio: 0.2,
                    content: `이러한 문제를 해결하기 위해 "${ref}" 등을 참고하여 합리적인 대안을 도출해 보았습니다. 우선 제도적으로는 "${pros}"의 장점을 극대화하면서도, 개인적 차원에서는 "${cons}"를 예방할 수 있는 가이드라인이 필요합니다. 이러한 실행력이 담보될 때 지속 가능한 성장이 가능합니다.`,
                    tip: "자신감 넘치는 눈빛으로 대안의 현실성과 장점을 확실하게 피치하세요.",
                    bullets: ["제도적 보완책", "개인 및 단체의 행동 강령", "참고 문헌 및 출처: " + ref],
                    visual: "발표의 핵심 제안을 담은 구조화된 로드맵 및 다이어그램"
                },
                {
                    title: "결론 및 질의응답 (Q&A)",
                    ratio: 0.1,
                    content: `결론을 말씀드리겠습니다. "${topic}"은 우리 모두가 지혜를 모아야 할 중요한 과제입니다. 이번 발표를 통해 "${purpose}"라는 목표가 잘 전달되었기를 바라며, 이상으로 발표를 마치겠습니다. 경청해 주셔서 감사합니다. 지금부터 질문을 받도록 하겠습니다.`,
                    tip: "발표의 핵심 메시지를 한 문장으로 강력히 요약하고 가벼운 목례를 하세요.",
                    bullets: ["종합 요약", "마지막 제언 및 슬로건", "Q&A 안내"],
                    visual: "경청에 감사하는 엔딩 카드 및 질문 접수 레이아웃"
                }
            ];
            
            qa = [
                {
                    q: `발표 중 언급하신 "${core}"의 가장 큰 원인은 무엇이라고 보십니까?`,
                    a: `환경적 변화와 함께 사회적 지지 시스템의 부재가 복합적으로 작용한 결과라고 생각합니다.`
                },
                {
                    q: `반대 의견인 "${cons}"에 대해 찬성 측은 어떤 논리로 방어할 수 있을까요?`,
                    a: `완전한 배제보다는 일부 단점을 보완하는 절충안과 규제 모니터링을 동반하면 단점을 보충할 수 있다는 논리가 타당합니다.`
                }
            ];
        }

        // Adjust contents based on 3m, 5m, 10m length limitations
        if (timeLimit === 3) {
            // Shorten content
            sections.forEach(sec => {
                sec.content = sec.content.substring(0, sec.content.length * 0.7) + "...";
            });
        } else if (timeLimit === 10) {
            // Make content longer/deeper by expanding text
            sections.forEach(sec => {
                if (lang === 'en') {
                    sec.content += ` In addition to this point, we must carefully analyze the empirical data surrounding this phenomenon. Case studies suggest that early interventions yielded over 85% success rate. Hence, expanding our focus to incorporate these details remains a paramount task for all researchers involved.`;
                } else if (lang === 'zh') {
                    sec.content += ` 此外，我们还需要结合实际案例进行深入探讨。统计数据显示，相关的实践项目在不同国家和学校都取得了显著成效。因此，我们非常有必要加大对此项议题的研究力度，探索更多切实可行的方案。`;
                } else {
                    sec.content += ` 덧붙여, 우리는 이 현상이 가지는 다차원적인 특성을 깊이 파악해야 합니다. 최근 진행된 실증 연구 분석에 따르면, 조기 대응 매뉴얼이 구축된 곳과 그렇지 않은 곳 사이에 약 40% 이상의 회복 속도 격차가 관찰되었습니다. 이는 본 발표의 실효성을 뒷받침하는 핵심 근거입니다.`;
                }
            });
        }

        return { sections, qa };
    }

    // Format seconds into MM:SS
    function formatTime(secs) {
        const m = Math.floor(secs / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    // Timer controls for Speech Pacer
    function resetTimer() {
        clearInterval(timerInterval);
        isPlaying = false;
        timerSeconds = 0;
        btnPacerPlay.innerHTML = `<span class="icon">▶️</span> <span class="lbl">연습 타이머 시작</span>`;
        pacerTimerDisplay.classList.add('hidden');
        
        // Remove highlights
        document.querySelectorAll('.script-section').forEach(sec => {
            sec.classList.remove('highlighted');
        });
    }

    btnPacerPlay.addEventListener('click', () => {
        const lang = selectLang.value;
        const locale = localizations[lang];

        if (isPlaying) {
            // Pause
            clearInterval(timerInterval);
            isPlaying = false;
            btnPacerPlay.innerHTML = `<span class="icon">▶️</span> <span class="lbl">${locale.pacerPlay}</span>`;
            showToast("연습 타이머가 일시정지되었습니다.");
        } else {
            // Play
            isPlaying = true;
            pacerTimerDisplay.classList.remove('hidden');
            btnPacerPlay.innerHTML = `<span class="icon">⏸️</span> <span class="lbl">${locale.pacerPause}</span>`;
            showToast("발표 속도 맞춤형 타이머가 시작되었습니다.");

            timerInterval = setInterval(() => {
                timerSeconds++;
                pacerTimerDisplay.textContent = `${formatTime(timerSeconds)} / ${formatTime(timerTotalSeconds)}`;

                // Highlight active script section
                let currentSectionFound = false;
                document.querySelectorAll('.script-section').forEach(sec => {
                    const start = parseInt(sec.dataset.start);
                    const end = parseInt(sec.dataset.end);

                    if (timerSeconds >= start && timerSeconds < end) {
                        sec.classList.add('highlighted');
                        sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        currentSectionFound = true;
                    } else {
                        sec.classList.remove('highlighted');
                    }
                });

                if (timerSeconds >= timerTotalSeconds) {
                    resetTimer();
                    showToast("발표 연습이 종료되었습니다! 수고하셨습니다.");
                }
            }, 1000);
        }
    });

    // Copy to clipboard utils
    function copyTextToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast("클립보드에 복사되었습니다!");
        }).catch(err => {
            console.error('Copy failed: ', err);
        });
    }

    btnCopyScript.addEventListener('click', () => {
        let fullScript = "";
        document.querySelectorAll('.script-section').forEach(sec => {
            const label = sec.querySelector('.section-tag').innerText;
            const body = sec.querySelector('.section-body').innerText;
            fullScript += `${label}\n${body}\n\n`;
        });
        copyTextToClipboard(fullScript);
    });

    btnDownloadScript.addEventListener('click', () => {
        let fullScript = `=== PresentAI 발표 원고 ===\n주제: ${inputTopic.value}\n제목: ${inputTitle.value}\n\n`;
        document.querySelectorAll('.script-section').forEach(sec => {
            const label = sec.querySelector('.section-tag').innerText;
            const body = sec.querySelector('.section-body').innerText;
            fullScript += `${label}\n${body}\n\n`;
        });
        downloadBlob(fullScript, `발표원고_${inputTopic.value}.txt`);
    });

    btnCopyPpt.addEventListener('click', () => {
        let pptContent = "";
        document.querySelectorAll('.ppt-slide-card').forEach(card => {
            const title = card.querySelector('.slide-title').innerText;
            const bullets = Array.from(card.querySelectorAll('.slide-bullets li')).map(li => li.innerText).join('\n');
            const visual = card.querySelector('.slide-tip').innerText;
            pptContent += `${title}\n${bullets}\n${visual}\n\n`;
        });
        copyTextToClipboard(pptContent);
    });

    btnDownloadPpt.addEventListener('click', () => {
        let pptContent = `=== PresentAI PPT 목차 및 장표 가이드 ===\n주제: ${inputTopic.value}\n\n`;
        document.querySelectorAll('.ppt-slide-card').forEach(card => {
            const title = card.querySelector('.slide-title').innerText;
            const bullets = Array.from(card.querySelectorAll('.slide-bullets li')).map(li => li.innerText).join('\n');
            const visual = card.querySelector('.slide-tip').innerText;
            pptContent += `${title}\n${bullets}\n${visual}\n\n`;
        });
        downloadBlob(pptContent, `PPT목차_${inputTopic.value}.txt`);
    });

    btnCopyQa.addEventListener('click', () => {
        let qaText = "";
        document.querySelectorAll('.qa-card').forEach(card => {
            const q = card.querySelector('.qa-question').innerText;
            const a = card.querySelector('.qa-answer').innerText;
            qaText += `${q}\n${a}\n\n`;
        });
        copyTextToClipboard(qaText);
    });

    function downloadBlob(content, filename) {
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("파일이 생성 및 다운로드되었습니다.");
    }
});
