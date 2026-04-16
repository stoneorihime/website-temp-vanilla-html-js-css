const CONFIG = {
    languages: {
        en: {
            nav: {
                home: "Command Center",
                philosophy: "Philosophy",
                curriculum: "Curriculum",
                environmental: "Environmental",
                futureSkills: "Future Skills",
                team: "Team",
                enrollment: "Enrollment",
                lab: "The Lab",
                toggle: "EN / 繁中"
            },
            home: {
                title: "Command Center",
                desc: "Welcome to the central nexus of the Alternative Learning Group.",
                status: "System Status"
            },
            philosophy: {
                title: "Our Philosophy",
                desc: "Redefining education through a blend of science, nature, and logic.",
                content: "Our approach is not confined by traditional classroom walls. We believe in an emergent learning model that adapts to the environment and the individual."
            },
            curriculum: {
                title: "The Curriculum",
                desc: "Scientific Blueprint outlining the educational matrix.",
                table: { id: "ID", subject: "Subject", type: "Type", credits: "Credits" }
            },
            environmental: {
                title: "Environmental",
                desc: "Integrating nature and technology.",
                status: "[Data stream initializing...]"
            },
            futureSkills: {
                title: "Future Skills",
                desc: "Preparing for tomorrow, today.",
                content: "Logic, Programming, and Adaptability."
            },
            team: {
                title: "The Team",
                desc: "Meet the architects of the future.",
                sections: { core: "Educators", mentors: "Mentors" }
            },
            enrollment: {
                title: "Enrollment",
                desc: "Join the network."
            },
            lab: {
                title: "The Lab",
                desc: "Experimental learning and archives.",
                content: "Accessing archives..."
            }
        },
        zh: {
            nav: {
                home: "指揮中心",
                philosophy: "教育理念",
                curriculum: "課程藍圖",
                environmental: "環境專案",
                futureSkills: "未來技能",
                team: "團隊成員",
                enrollment: "入學申請",
                lab: "研究室",
                toggle: "繁中 / EN"
            },
            home: {
                title: "指揮中心",
                desc: "歡迎來到自學團體的中央樞紐。",
                status: "系統狀態"
            },
            philosophy: {
                title: "教育理念",
                desc: "透過科學、自然和邏輯的融合，重新定義教育。",
                content: "我們的教學方法不受傳統教室牆壁的限制。我們相信適應環境和個人的湧現式學習模式。"
            },
            curriculum: {
                title: "課程藍圖",
                desc: "描繪教育矩陣的科學藍圖。",
                table: { id: "代碼", subject: "科目名稱", type: "類型", credits: "學分" }
            },
            environmental: {
                title: "環境專案",
                desc: "整合自然與科技。",
                status: "[數據流初始化中...]"
            },
            futureSkills: {
                title: "未來技能",
                desc: "今天就為明天做好準備。",
                content: "邏輯、編程和適應能力。"
            },
            team: {
                title: "團隊成員",
                desc: "認識未來的建築師。",
                sections: { core: "核心導師", mentors: "客座導師" }
            },
            enrollment: {
                title: "入學申請",
                desc: "加入網絡。"
            },
            lab: {
                title: "研究室",
                desc: "實驗學習與檔案館。",
                content: "存取檔案中..."
            }
        }
    },
    subjects: [
        { id: "SCI101", en: "Applied Sciences", zh: "應用科學", credits: 4, type: "Core" },
        { id: "LOG201", en: "Advanced Logic", zh: "進階邏輯", credits: 3, type: "Core" },
        { id: "ENG101", en: "Global English", zh: "全球英語", credits: 3, type: "Comm" },
        { id: "ENV301", en: "Eco-Systems Engineering", zh: "生態系統工程", credits: 4, type: "Project" },
        { id: "DAT401", en: "Data Architectures", zh: "數據架構", credits: 3, type: "Elective" },
    ],
    team: {
        educators: [
            { nameEn: "Dr. Alan Turing", nameZh: "艾倫·圖靈博士", roleEn: "Lead Instructor", roleZh: "首席導師" },
            { nameEn: "Ada Lovelace", nameZh: "愛達·勒芙蕾絲", roleEn: "Logic Specialist", roleZh: "邏輯專家" },
            { nameEn: "Carl Sagan", nameZh: "卡爾·薩根", roleEn: "Science Facilitator", roleZh: "科學引導員" },
        ],
        mentors: [
            { nameEn: "Richard Feynman", nameZh: "理查·費曼", roleEn: "Physics Mentor", roleZh: "物理導師" },
            { nameEn: "Marie Curie", nameZh: "瑪麗·居禮", roleEn: "Chemistry Mentor", roleZh: "化學導師" },
        ]
    }
};

class App {
    constructor() {
        this.language = 'en';
        this.activeTab = 'home';
        this.isTerminalOpen = false;
        
        this.springPos = { x: -1.4, y: 0 };
        this.springRot = { x: 0, y: 10 };
        this.vel = { px: 0, py: 0, rx: 0, ry: 0 };
        this.stiffness = 100;
        this.damping = 40;
        this.mass = 1;
        this.mouseX = 0.5;
        this.mouseY = 0.5;

        this.init();
    }

    init() {
        this.initThree();
        this.initDust();
        this.initSineWaves();
        this.render();
        this.updateGrowthTracker();
        
        lucide.createIcons();
        this.initCursor();
        window.addEventListener('resize', () => this.onResize());
    }

    initCursor() {
        const cursor = document.getElementById('custom-cursor');
        window.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursor.style.opacity = '1';
            
            // Background target updates
            this.mouseX = e.clientX / window.innerWidth;
            this.mouseY = e.clientY / window.innerHeight;
        });

        // Ensure cursor is hidden but custom cursor is visible even on interactive elements
        const updateInteractive = () => {
            document.querySelectorAll('button, a, input, [onclick]').forEach(el => {
                if (el.dataset.cursorBound) return;
                el.dataset.cursorBound = "true";
                el.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'scale(1.5)';
                    cursor.style.borderColor = 'var(--lime)';
                });
                el.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'scale(1)';
                    cursor.style.borderColor = 'var(--emerald)';
                });
            });
        };

        updateInteractive();
        
        // Dynamic observer for new elements
        const observer = new MutationObserver(updateInteractive);
        observer.observe(document.body, { childList: true, subtree: true });
    }

    // --- Core UI Methods ---
    setActiveTab(tabId) {
        if (this.activeTab === tabId) return;
        this.activeTab = tabId;
        
        // Update Nav Buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.dataset.tab === tabId) {
                btn.classList.add('active', 'text-[#2dd4bf]', 'bg-[rgba(45,212,191,0.2)]', 'border', 'border-[rgba(45,212,191,0.5)]', 'shadow-[0_0_10px_rgba(45,212,191,0.3)]', 'glow');
                btn.classList.remove('text-gray-300', 'text-gray-400');
            } else {
                btn.classList.remove('active', 'text-[#2dd4bf]', 'bg-[rgba(45,212,191,0.2)]', 'border', 'border-[rgba(45,212,191,0.5)]', 'shadow-[0_0_10px_rgba(45,212,191,0.3)]', 'glow');
                btn.classList.add(btn.parentElement.id === 'main-nav' ? 'text-gray-300' : 'text-gray-400');
            }
        });

        // Update Views
        document.querySelectorAll('.page-view').forEach(view => {
            view.classList.remove('active');
            if (view.id === `view-${tabId}`) {
                view.classList.add('active');
            }
        });

        this.updateGrowthTracker();

        // Re-trigger Matrix animation for the active tab's title
        const lang = CONFIG.languages[this.language];
        let titleId = '';
        let titleText = '';

        switch(tabId) {
            case 'home': titleId = 'home-title'; titleText = lang.home.title; break;
            case 'philosophy': titleId = 'philosophy-title'; titleText = lang.philosophy.title; break;
            case 'curriculum': titleId = 'curriculum-title'; titleText = lang.curriculum.title; break;
            case 'environmental': titleId = 'environmental-title'; titleText = lang.environmental.title; break;
            case 'future-skills': titleId = 'future-skills-title'; titleText = lang.futureSkills.title; break;
            case 'team': titleId = 'team-title'; titleText = lang.team.title; break;
            case 'enrollment': titleId = 'enrollment-title'; titleText = lang.enrollment.title; break;
            case 'lab': titleId = 'lab-title'; titleText = lang.lab.title; break;
        }

        if (titleId && titleText) {
            this.animateText(titleId, titleText);
        }

        // Dashboard specific animations
        if (tabId === 'home') {
            this.animateText('home-status-title', lang.home.status);
            this.animateText('home-status-1', '[ONLINE] Educational Matrix');
            this.animateText('home-status-2', '[ONLINE] Student Cohorts');
            this.animateText('home-status-3', '[ONLINE] Environmental Protocols');
        }
    }

    toggleLanguage() {
        this.language = this.language === 'en' ? 'zh' : 'en';
        this.render();
    }

    render() {
        const lang = CONFIG.languages[this.language];
        const isEn = this.language === 'en';

        // Update Nav
        this.animateText('nav-home-text', lang.nav.home);
        this.animateText('nav-philosophy-text', lang.nav.philosophy);
        this.animateText('nav-curriculum-text', lang.nav.curriculum);
        this.animateText('nav-environmental-text', lang.nav.environmental);
        this.animateText('nav-future-skills-text', lang.nav.futureSkills);
        this.animateText('nav-team-text', lang.nav.team);
        this.animateText('nav-enrollment-text', lang.nav.enrollment);
        this.animateText('nav-lab-text', lang.nav.lab);
        this.animateText('lang-toggle-text', lang.nav.toggle);

        // Update Home
        this.animateText('home-title', lang.home.title);
        this.animateText('home-desc', lang.home.desc);
        this.animateText('home-status-title', lang.home.status);
        this.animateText('home-status-1', '[ONLINE] Educational Matrix');
        this.animateText('home-status-2', '[ONLINE] Student Cohorts');
        this.animateText('home-status-3', '[ONLINE] Environmental Protocols');

        // Update Philosophy
        this.animateText('philosophy-title', lang.philosophy.title);
        document.getElementById('philosophy-desc').textContent = lang.philosophy.desc;
        document.getElementById('philosophy-content').textContent = lang.philosophy.content;

        // Update Curriculum Table
        this.animateText('curriculum-title', lang.curriculum.title);
        document.getElementById('curriculum-desc').textContent = lang.curriculum.desc;
        document.getElementById('table-id-head').textContent = lang.curriculum.table.id;
        document.getElementById('table-subject-head').textContent = lang.curriculum.table.subject;
        document.getElementById('table-type-head').textContent = lang.curriculum.table.type;
        document.getElementById('table-credits-head').textContent = lang.curriculum.table.credits;

        const tableBody = document.getElementById('curriculum-body');
        tableBody.innerHTML = CONFIG.subjects.map(sub => `
            <tr class="border-b border-[rgba(45,212,191,0.2)] hover:bg-[rgba(45,212,191,0.1)] transition-colors">
                <td class="p-4 text-[#a3e635] font-bold">${sub.id}</td>
                <td class="p-4 text-white font-sans tracking-wide">${isEn ? sub.en : sub.zh}</td>
                <td class="p-4 text-gray-400 hidden sm:table-cell">${sub.type}</td>
                <td class="p-4 text-white font-bold text-right">${sub.credits}.0</td>
            </tr>
        `).join('');

        // Update Environmental
        this.animateText('environmental-title', lang.environmental.title);
        document.getElementById('environmental-desc').textContent = lang.environmental.desc;
        document.getElementById('environmental-status').textContent = lang.environmental.status;

        // Update Future Skills
        this.animateText('future-skills-title', lang.futureSkills.title);
        document.getElementById('future-skills-desc').textContent = lang.futureSkills.desc;
        document.getElementById('future-skills-content').textContent = lang.futureSkills.content;

        // Update Team View
        this.animateText('team-title', lang.team.title);
        document.getElementById('team-desc').textContent = lang.team.desc;
        
        const teamContent = document.getElementById('team-content');
        teamContent.innerHTML = `
            <section>
                <h2 class="text-2xl font-bold text-[#2dd4bf] mb-6 flex items-center gap-3">
                    <div class="h-2 w-2 rounded-full bg-[#a3e635] shadow-[0_0_8px_#a3e635]"></div>
                    ${lang.team.sections.core}
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${CONFIG.team.educators.map((member, i) => `
                        <div class="glass-panel glass-panel-hover p-6 rounded-xl relative overflow-hidden group">
                            <div class="absolute top-0 right-0 p-4 opacity-10 font-mono text-6xl rotate-12 transition-transform group-hover:rotate-0">${i+1}</div>
                            <h3 class="text-xl font-bold text-white mb-2">${isEn ? member.nameEn : member.nameZh}</h3>
                            <p class="text-[#a3e635] font-mono text-sm">${isEn ? member.roleEn : member.roleZh}</p>
                            <div class="mt-4 pt-4 border-t border-[rgba(45,212,191,0.2)] text-gray-400 text-xs font-mono">ID: EDU-${i}0${i+1}</div>
                        </div>
                    `).join('')}
                </div>
            </section>
            <section>
                <h2 class="text-2xl font-bold text-[#2dd4bf] mb-6 flex items-center gap-3">
                    <div class="h-2 w-2 rounded-full bg-[#cfba2b] shadow-[0_0_8px_#cfba2b]"></div>
                    ${lang.team.sections.mentors}
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${CONFIG.team.mentors.map((member, i) => `
                        <div class="glass-panel glass-panel-hover p-6 rounded-xl border-dashed border-[rgba(45,212,191,0.4)]">
                            <h3 class="text-xl font-bold text-white mb-2">${isEn ? member.nameEn : member.nameZh}</h3>
                            <p class="text-[#a3e635] font-mono text-sm">${isEn ? member.roleEn : member.roleZh}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;

        // Update Enrollment
        this.animateText('enrollment-title', lang.enrollment.title);
        document.getElementById('enrollment-desc').textContent = lang.enrollment.desc;

        // Update Lab
        this.animateText('lab-title', lang.lab.title);
        document.getElementById('lab-desc').textContent = lang.lab.desc;
        document.getElementById('lab-content').textContent = lang.lab.content;

        // Re-initialize icons for any new content if needed
        lucide.createIcons();

        // Initialized classes
        document.body.classList.add('app-ready');
    }

    // --- Three.js Gradient Implementation ---
    initThree() {
        const container = document.getElementById('shader-canvas-container');
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 3.2;

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(this.renderer.domElement);

        this.geometry = new THREE.PlaneGeometry(16, 16, 128, 128);
        
        // Exact ShaderGradient implementation logic
        const vertexShader = `
            uniform float uTime;
            uniform float uAmplitude;
            uniform float uDensity;
            uniform float uFrequency;
            varying vec2 vUv;
            varying float vNoise;

            // Simplex 3D Noise for displacement
            vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
            vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
            float snoise(vec3 v){ 
              const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
              const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
              vec3 i  = floor(v + dot(v, C.yyy) );
              vec3 x0 =   v - i + dot(i, C.xxx) ;
              vec3 g = step(x0.yzx, x0.xyz);
              vec3 l = 1.0 - g;
              vec3 i1 = min( g.xyz, l.zxy );
              vec3 i2 = max( g.xyz, l.zxy );
              vec3 x1 = x0 - i1 + 1.0 * C.xxx;
              vec3 x2 = x0 - i2 + 2.0 * C.xxx;
              vec3 x3 = x0 - 3.0 * C.xxx ;
              i = mod(i, 289.0 ); 
              vec4 p = permute( permute( permute( 
                         i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                       + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
                       + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
              float n_ = 1.0/7.0;
              vec3  ns = n_ * D.wyz - D.xzx;
              vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
              vec4 x_ = floor(j * ns.z);
              vec4 y_ = floor(j - 7.0 * x_ );
              vec4 x = x_ *ns.x + ns.yyyy;
              vec4 y = y_ *ns.x + ns.yyyy;
              vec4 h = 1.0 - abs(x) - abs(y);
              vec4 b0 = vec4( x.xy, y.xy );
              vec4 b1 = vec4( x.zw, y.zw );
              vec4 s0 = floor(b0)*2.0 + 1.0;
              vec4 s1 = floor(b1)*2.0 + 1.0;
              vec4 sh = -step(h, vec4(0.0));
              vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
              vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
              vec3 p0 = vec3(a0.xy,h.x);
              vec3 p1 = vec3(a0.zw,h.y);
              vec3 p2 = vec3(a1.xy,h.z);
              vec3 p3 = vec3(a1.zw,h.w);
              vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
              p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
              vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
              m = m * m;
              return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                            dot(p2,x2), dot(p3,x3) ) );
            }

            void main() {
                vUv = uv;
                float noise = snoise(vec3(position.xy * uDensity, uTime * uFrequency * 0.1));
                vNoise = noise;
                vec3 newPos = position;
                newPos.z += noise * uAmplitude;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
            }
        `;

        const fragmentShader = `
            uniform float uTime;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            uniform vec3 uColor3;
            varying vec2 vUv;
            varying float vNoise;

            float random(vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
            }

            void main() {
                vec3 color = mix(uColor1, uColor2, vNoise * 0.5 + 0.5);
                color = mix(color, uColor3, clamp(vNoise, 0.0, 1.0));
                
                // Subtle grain
                float grain = random(vUv + uTime) * 0.04;
                color += grain;
                
                gl_FragColor = vec4(color, 1.0);
            }
        `;

        this.material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uAmplitude: { value: 4.0 },
                uDensity: { value: 4.5 },
                uFrequency: { value: 6.5 },
                uColor1: { value: new THREE.Color("#4ecc86") },
                uColor2: { value: new THREE.Color("#009600") },
                uColor3: { value: new THREE.Color("#b0aa54") }
            },
            vertexShader,
            fragmentShader,
            transparent: true
        });

        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.mesh.rotation.z = 0.87; // 50 degrees
        this.scene.add(this.mesh);

        this.animate();
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const time = performance.now() * 0.001;
        
        // Update Shader logic (uSpeed approx 0.3)
        if (this.material) {
            this.material.uniforms.uTime.value = time * 0.3;
        }

        // Spring Physics for Background transformation
        const dt = 0.016; 
        const targetPX = -1.4 + (this.mouseX - 0.5) * 0.4;
        const targetRY = 10 + (this.mouseX - 0.5) * 10;
        const targetPY = (this.mouseY - 0.5) * -0.3;
        const targetRX = (this.mouseY - 0.5) * 6;

        const applySpring = (cur, target, velKey) => {
            const force = (target - cur) * this.stiffness - this.vel[velKey] * this.damping;
            const acc = force / this.mass;
            this.vel[velKey] += acc * dt;
            return cur + this.vel[velKey] * dt;
        };

        this.springPos.x = applySpring(this.springPos.x, targetPX, 'px');
        this.springPos.y = applySpring(this.springPos.y, targetPY, 'py');
        this.springRot.x = applySpring(this.springRot.x, targetRX, 'rx');
        this.springRot.y = applySpring(this.springRot.y, targetRY, 'ry');

        if (this.mesh) {
            this.mesh.position.x = this.springPos.x;
            this.mesh.position.y = this.springPos.y;
            this.mesh.rotation.x = this.springRot.x * (Math.PI / 180);
            this.mesh.rotation.y = this.springRot.y * (Math.PI / 180);
        }

        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    // --- Dust Motes ---
    initDust() {
        const container = document.getElementById('ambient-layers');
        for (let i = 0; i < 40; i++) {
            const mote = document.createElement('div');
            const size = Math.random() * 4 + 1;
            mote.className = 'absolute rounded-full bg-white blur-[1px] animate-float';
            mote.style.width = `${size}px`;
            mote.style.height = `${size}px`;
            mote.style.top = `${Math.random() * 100}%`;
            mote.style.left = `${Math.random() * 100}%`;
            mote.style.opacity = Math.random() * 0.3 + 0.1;
            mote.style.animationDuration = `${Math.random() * 15 + 10}s`;
            mote.style.animationDelay = `${Math.random() * 10}s`;
            container.appendChild(mote);
        }
    }

    // --- Sine Waves ---
    initSineWaves() {
        const container = document.getElementById('sine-wave-container');
        const waves = [
            { id: 'wave1', color: '#ff0000', amp: 120, freq: 0.05, speed: 0.02, offset: -60 },
            { id: 'wave2', color: '#ffff00', amp: 150, freq: 0.03, speed: 0.015, offset: 0 },
            { id: 'wave3', color: '#0000ff', amp: 130, freq: 0.04, speed: 0.025, offset: 60 }
        ];

        waves.forEach(w => {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 1000 400");
            svg.setAttribute("preserveAspectRatio", "none");
            svg.setAttribute("class", "absolute w-full h-[400px] pointer-events-none opacity-90 transition-opacity duration-1000");
            svg.style.mixBlendMode = "screen";
            svg.style.top = "50%";
            svg.style.transform = `translateY(calc(-50% + ${w.offset}px))`;

            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("fill", "transparent");
            path.setAttribute("stroke", w.color);
            path.setAttribute("stroke-width", "120");
            svg.appendChild(path);
            container.appendChild(svg);

            let phase = 0;
            const animateWave = () => {
                const points = 100;
                const width = 1000;
                const height = 400;
                let pathData = `M 0 200`;

                for (let i = 0; i <= points; i++) {
                    const x = (i / points) * width;
                    const y = 200 + Math.sin(i * w.freq + phase) * w.amp;
                    pathData += ` L ${x} ${y}`;
                }
                path.setAttribute("d", pathData);
                phase += w.speed;
                requestAnimationFrame(animateWave);
            };
            animateWave();
        });
    }

    // --- Growth Tracker ---
    updateGrowthTracker() {
        const stages = { home: 0, philosophy: 1, curriculum: 2, environmental: 3, "future-skills": 4, team: 5, enrollment: 6, lab: 7 };
        const currentStage = stages[this.activeTab] || 0;
        const progress = (currentStage / 7) * 100;
        const circle = document.getElementById('growth-circle');
        const dasharray = 125.6; // 2 * PI * 20
        circle.style.strokeDashoffset = dasharray - (dasharray * progress) / 100;
    }

    // --- Terminal ---
    toggleTerminal() {
        this.isTerminalOpen = !this.isTerminalOpen;
        const term = document.getElementById('terminal-window');
        term.classList.toggle('hidden', !this.isTerminalOpen);
        if (this.isTerminalOpen) {
            document.getElementById('term-input').focus();
        }
    }

    handleCommand(e) {
        e.preventDefault();
        const input = document.getElementById('term-input');
        const cmd = input.value.trim().toLowerCase();
        if (!cmd) return;

        this.addLog(`> ${input.value}`, 'command');
        input.value = '';

        setTimeout(() => {
            switch (cmd) {
                case 'help':
                    this.addLog("Available commands:", 'output');
                    this.addLog("  help   - Show this message", 'output');
                    this.addLog("  json   - Dump raw site context state", 'output');
                    this.addLog("  debug  - Toggle debug frames (simulated)", 'output');
                    this.addLog("  login  - Simulated admin login override", 'output');
                    this.addLog("  clear  - Clear terminal output", 'output');
                    break;
                case 'json':
                    this.addLog(JSON.stringify({ language: this.language, activeTab: this.activeTab }, null, 2), 'output');
                    break;
                case 'debug':
                    document.body.classList.toggle('debug-frames');
                    this.addLog("DEBUG_FRAMES set to TOGGLE. UI outlines changed.", 'system');
                    break;
                case 'clear':
                    document.getElementById('terminal-logs').innerHTML = '';
                    break;
                case 'login':
                    this.addLog("Initiating admin override...", 'system');
                    this.addLog("ACCESS GRANTED. Welcome, Observer.", 'output');
                    break;
                default:
                    this.addLog(`Command not found: ${cmd}`, 'error');
            }
        }, 300);
    }

    addLog(content, type) {
        const logs = document.getElementById('terminal-logs');
        const div = document.createElement('div');
        div.className = type === 'error' ? 'text-red-400' : type === 'system' ? 'text-[#2dd4bf]' : 'text-[#a3e635] whitespace-pre-wrap';
        div.textContent = content;
        logs.appendChild(div);
        logs.scrollTop = logs.scrollHeight;
    }

    // --- Helpers ---
    animateText(elementId, text) {
        const el = document.getElementById(elementId);
        if (!el) return;

        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
        let iterations = 0;
        
        // Start with scramble color
        el.style.color = 'var(--lime)';
        
        const interval = setInterval(() => {
            el.innerText = text
                .split("")
                .map((char, index) => {
                    if (index < iterations) return text[index];
                    if (char === " ") return " ";
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");

            if (iterations >= text.length) {
                clearInterval(interval);
                el.style.color = ''; // Revert to original color (emerald/inherit)
            }
            
            iterations += 1 / 3; // Slow down slightly for clarity
        }, 30);
    }
}

// Initialize App
const app = new App();
window.app = app;
