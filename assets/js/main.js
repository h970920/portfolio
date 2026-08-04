const bootLines = [
    '[ OK ] Initializing endpoint security technical support portfolio...',
    '[ OK ] Loading ASM / ALYac / PMS support cases...',
    '[ OK ] Mounting Linux / MariaDB migration runbooks...',
    '[ OK ] Validating ASM6 Kubernetes deployment notes...',
    '[ OK ] Connecting ESTsecurity partner training portal...',
    '[ OK ] Indexing FortiGate and AI automation projects...',
    '[ OK ] Verifying profile: HONG SEONGWON',
    '',
    '  >> Welcome, HONG SEONGWON',
    '  >> Endpoint Security Portfolio Console v2026 ready',
    '',
];
const bootEl = document.getElementById('bootText');
let bi = 0,
    bj = 0,
    buf = '';
function bootTick() {
    if (bi >= bootLines.length) {
        setTimeout(() => document.getElementById('boot').classList.add('done'), 450);
        return;
    }
    const line = bootLines[bi];
    if (bj < line.length) {
        buf += line[bj++];
        bootEl.textContent = buf + '▌';
        setTimeout(bootTick, line.startsWith('[') ? 8 : 18);
    } else {
        buf += '\n';
        bootEl.textContent = buf;
        bi++;
        bj = 0;
        setTimeout(bootTick, 75);
    }
}
bootTick();
function pad(n) {
    return String(n).padStart(2, '0');
}
function nowKst() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} KST`;
}
setInterval(() => {
    document.getElementById('clock').textContent = nowKst();
}, 1000);
document.getElementById('clock').textContent = nowKst();
const logs = [
    'asm: service and database health checks indexed',
    'mariadb: backup / restore / migration workflow verified',
    'fileset: closed-network manual update procedure mounted',
    'asm6: kubernetes pods and salt state validation notes loaded',
    'support: application and server logs mapped to troubleshooting flow',
    'sql: custom software inventory and SIEM reporting queries indexed',
    'training: ESTsecurity partner engineer Notion portal connected',
    'alyac-linux: ransomware decoy incident workflow documented',
    'fw01: FortiGate policy and SSL VPN cases retained',
    'ai-lab: security operations prototypes deployed',
    'runbook: repeat support cases converted to reusable guides',
];
const liveLogs = document.getElementById('liveLogs');
let li = 0;
function pushLog() {
    const row = document.createElement('div');
    row.className = 'log-row text-fg';
    row.innerHTML = `<span class="text-dim">[${nowKst().slice(11, 19)}]</span> <span class="${li % 3 === 0 ? 'text-accent' : 'text-mid'}">${logs[li % logs.length]}</span>`;
    liveLogs.appendChild(row);
    while (liveLogs.children.length > 6) liveLogs.removeChild(liveLogs.firstChild);
    li++;
}
for (let i = 0; i < 4; i++) pushLog();
setInterval(pushLog, 1700);
const projects = [
    {
        id: 'CASE-019',
        title: 'ESTsecurity Partner Engineer Training Portal',
        cat: ['security', 'ops', 'content'],
        period: '2026',
        severity: 'HIGH',
        tools: ['Notion', 'ASM', 'ALYac', 'PMS', 'IA', 'EDR', 'Technical Enablement'],
        summary:
            '파트너 엔지니어가 EP 제품의 구축·운영·점검·장애 대응 자료를 한곳에서 확인할 수 있도록 외부 공유용 Notion 기술교육 페이지를 구성하고 제품별 가이드와 교육 흐름을 체계화했습니다.',
        impact: '반복 문의와 자료 탐색 시간을 줄이고, 파트너 엔지니어가 현장에서 동일한 기준으로 구축·점검·장애 대응을 수행할 수 있는 셀프서비스형 기술지원 포털 구축',
        demo: 'https://est-tech.notion.site/EST-SECURITY-386fe935d7a78059aecafce8bc5c430b?pvs=74',
    },
    {
        id: 'CASE-018',
        title: 'ASM Linux DB Migration & Closed-Network Operations',
        cat: ['linux', 'security', 'ops'],
        period: '2026',
        severity: 'CRITICAL',
        tools: ['ASM', 'Rocky Linux', 'MariaDB', 'Backup / Restore', 'Fileset', 'Offline Network'],
        summary:
            'ASM 서버의 OS 재구축과 DB 이관을 위해 MariaDB 백업·복원, 파일셋 반입, 설정 파일 검증, 서비스 기동 순서와 사후 점검 절차를 실습하고 가이드로 정리했습니다.',
        impact: '폐쇄망과 OS 전환 환경에서도 데이터 정합성과 서비스 연속성을 확인할 수 있도록 작업 전 백업부터 DB 복원·SERVER_KEY 확인·클라이언트 통신 검증까지 표준 절차화',
    },
    {
        id: 'CASE-017',
        title: 'ASM6 Kubernetes Deployment Validation',
        cat: ['linux', 'security', 'ops'],
        period: '2026',
        severity: 'HIGH',
        tools: ['ASM6', 'Kubernetes', 'K3s', 'Salt', 'MariaDB', 'Swagger', 'Rocky Linux 9'],
        summary:
            'Rocky Linux 기반 ASM6 단일 서버를 구축하고 Pod·Service·MariaDB·스케줄러·클라이언트 업데이터 상태를 검증했습니다. 설치 과정에서 발생한 bootstrap, 버전 불일치, 파일서버 경로 이슈를 재현하고 점검 흐름을 정리했습니다.',
        impact: '신규 아키텍처의 설치 성공 여부를 화면 확인에만 의존하지 않고 Kubernetes 리소스·Salt state·DB 데이터·업데이트 로그로 교차 검증하는 기술지원 체크리스트 구축',
    },
    {
        id: 'CASE-016',
        title: 'EP Technical Support & Custom SQL Reporting',
        cat: ['security', 'ops'],
        period: '2026',
        severity: 'HIGH',
        tools: ['ASM', 'PMS', 'MariaDB', 'SQL', 'SIEM View', 'Log Analysis'],
        summary:
            '제품 설치·통신·업데이트·정책 적용 이슈를 로그와 DB 구조를 기준으로 분석하고, 고객 요구에 맞춘 소프트웨어 설치 현황·사용자 자산 정보·SIEM 연동용 사용자 정의 SQL을 작성했습니다.',
        impact: '단순 증상 대응을 넘어 조회 컬럼·검색 조건·탐지 이력 유무를 반영한 재사용 가능한 쿼리와 점검 절차로 기술지원 품질과 응답 일관성 향상',
    },
    {
        id: 'CASE-015',
        title: 'AI Packet Traffic Risk Reviewer',
        cat: ['network', 'security', 'ops'],
        period: '2026',
        severity: 'CRITICAL',
        tools: ['Python', 'Streamlit', 'PCAP/PCAPNG', 'DNS/HTTP/TLS', 'IOC Matching', 'FortiGate Log', 'Zeek Log'],
        summary:
            'PCAP/PCAPNG 기반 네트워크 트래픽을 분석해 IP·Port·Protocol·DNS·HTTP·TLS 흐름과 IOC 후보를 추출하고, 룰 기반 탐지 및 AI 스타일 보안 위험 요약 리포트를 제공하는 패킷 분석 보조 도구를 제작했습니다.',
        impact: '민감한 PCAP 파일은 외부 서버에 업로드하지 않도록 로컬 Windows 분석 버전과 샘플 데이터 기반 Streamlit 웹 데모 버전을 분리 설계한 보안 운영 자동화 프로젝트',
        demo: 'https://ai-packet-traffic-risk-reviewer.streamlit.app/',
        code: 'https://github.com/h970920/ai-packet-traffic-risk-reviewer',
    },
    {
        id: 'CASE-014',
        title: 'AI WMS QR Asset Management System',
        cat: ['ops', 'security', 'content'],
        period: '2026',
        severity: 'HIGH',
        tools: ['React', 'JavaScript', 'QR Code', 'WMS', 'SQL Schema', 'Vercel', 'AI-assisted Prototyping'],
        summary:
            '이화산업 WMS QR코드 파레트 자산관리 시스템은 창고 내 파레트와 자산을 QR코드 기반으로 등록·조회·관리하고, 입고·보관·출고 흐름에 맞춰 위치와 상태를 추적할 수 있도록 구현한 현장형 업무 자동화 웹앱입니다.',
        impact: 'WMS 운영 화면, QR 기반 식별 구조, 파레트·자산 데이터 모델, 입출고 상태 관리 흐름을 설계하고 Vercel을 통해 배포한 AI-assisted 프로토타이핑 프로젝트',
        demo: 'https://ewha-wms-ver-02.vercel.app/',
        pdf: './pdf/AI_WMS_QR_Asset_Management_System_Runbook.pdf',
    },
    {
        id: 'CASE-013',
        title: 'AI Firewall Policy Risk Reviewer',
        cat: ['network', 'security', 'ops'],
        period: '2026',
        severity: 'HIGH',
        tools: ['FortiGate', 'Firewall Policy', 'CSV Import', 'Risk Scoring', 'JavaScript', 'Security Automation'],
        summary:
            'FortiGate 방화벽 정책 CSV를 업로드하면 ANY 정책, 광범위한 출발지·목적지, 위험 포트, 과도한 서비스 허용, 미사용 정책 후보를 자동 탐지하고 정책별 위험도와 개선 우선순위를 시각화하는 웹 솔루션을 제작했습니다.',
        impact: '수작업 중심의 방화벽 정책 검토 업무를 자동화 가능한 구조로 전환하고, 보안 감사·ISMS 증적·정책 정비 업무에 활용 가능한 포트폴리오 산출물로 구현',
        demo: 'https://h970920.github.io/firewall-policy-risk-reviewer/',
        pdf: './pdf/AI_Firewall_Policy_Risk_Reviewer_Runbook.pdf',
    },
    {
        id: 'CASE-012',
        title: 'AI-Powered IT Asset Management System',
        cat: ['ops', 'security', 'content'],
        period: '2026',
        severity: 'LOW',
        tools: ['HTML', 'CSS', 'JavaScript', 'CSV Import', 'AI Rules', 'Asset Dashboard', 'GitHub Pages'],
        summary:
            'IT 자산 데이터를 CSV로 업로드하면 자산 유형, 사용 상태, 점검 필요 여부, 리스크 등급을 자동 분류하고 대시보드 형태로 시각화하는 AI 기반 IT 자산관리 웹 솔루션을 제작했습니다.',
        impact: 'IT 자산 현행화, 불용자산 식별, 보안 점검 우선순위 산정, 자산관리 업무 자동화 가능성을 포트폴리오 프로젝트로 구현',
        demo: 'https://h970920.github.io/ai-it-asset-manager/',
        pdf: './pdf/AI_Powered_IT_Asset_Management_System_Runbook.pdf',
    },
    {
        id: 'CASE-001',
        title: 'FortiGate 기반 L4 분리 및 무중단 배포',
        cat: ['network', 'security'],
        period: '2025.05.28',
        severity: 'HIGH',
        tools: ['FortiGate', 'Virtual Server', 'SSL Offloading', 'Rolling Deploy'],
        summary:
            'safe.payprotocol.io 서비스 중단 없이 백엔드 서버 신규 버전을 배포하기 위해 특정 Real Server를 L4 로드밸런서 구성에서 분리하고, 배포·검증 후 재등록하는 롤링 배포 구조를 수행했습니다.',
        impact: '서비스 중단 없이 백엔드 서버 교체 및 기능 개선, 인증서·방화벽 정책·VIP 구조 유지',
    },
    {
        id: 'CASE-002',
        title: 'PCI BO 사이트 로드밸런싱 및 접근통제 작업',
        cat: ['network', 'security'],
        period: '2024.10.01~10.07',
        severity: 'HIGH',
        tools: ['FortiGate', 'Real Server', 'Health Check', 'VIP', 'SSL Certificate'],
        summary:
            'SSL 인증서 Import, Real Server 구성, HTTP Health Check, HTTPS Virtual Server 생성, 방화벽 정책 생성 및 로그 확인을 통해 PCI BO 사이트 로드밸런싱을 구현했습니다.',
        impact: '로드밸런싱 구현 및 서버 로그 확인, 허가받은 사용자만 접근 가능한 보안 구조 검토',
    },
    {
        id: 'CASE-003',
        title: 'SSL-VPN 서버 접속 장애 분석 및 정책 수정',
        cat: ['network', 'security'],
        period: '2026',
        severity: 'MEDIUM',
        tools: ['FortiGate', 'SSL VPN', 'SSH', 'Routing'],
        summary:
            'SSL-VPN 연결 후 10.10.30.30 서버 SSH 접속이 timeout 되는 장애를 서버 게이트웨이, 방화벽, FortiGate 정책 순서로 분석했습니다. Outgoing Interface 설정 오류를 확인해 실제 서버 대역 기준 정책으로 수정했습니다.',
        impact: 'VPN 사용자 내부 서버 접근 장애 원인 식별 및 FortiGate 정책 기준 정비',
    },
    {
        id: 'CASE-004',
        title: 'PowerEdge R450 / Rocky Linux EPP 서버 긴급 복구',
        cat: ['linux', 'ops'],
        period: '2025.11.03',
        severity: 'CRITICAL',
        tools: ['Rocky Linux 8.6', 'XFS', 'xfs_repair', 'Emergency Mode'],
        summary:
            'XFS 파일시스템 손상으로 Emergency Mode에 진입한 내부망 관리 서버에 콘솔 접속 후 /home 볼륨 상태를 확인하고 xfs_repair를 수행했습니다.',
        impact: 'Emergency Mode 해제, /home 마운트 복구, 네트워크 인터페이스 확인까지 복구 절차 수행',
    },
    {
        id: 'CASE-005',
        title: 'Linux OS 보안설정 및 서버 인수인계 가이드',
        cat: ['linux', 'security'],
        period: '2024.09.21',
        severity: 'MEDIUM',
        tools: ['Linux', 'SSH', 'SELinux', 'sudoers', 'bashrc', 'crond'],
        summary:
            '로케일·타임존, KVM 디스크 마운트, yum 설정, 불필요 계정 삭제, 서비스 계정 권한, SSH 취약 알고리즘 비활성화, PermitRootLogin no, 세션 타임아웃 등 OS 보안 설정 기준을 문서화했습니다.',
        impact: '서버 운영 일관성 확보 및 신규 담당자 인수인계 가능 수준의 기준 정리',
    },
    {
        id: 'CASE-006',
        title: 'FortiGate UTM 정책 생성 및 운영 표준화',
        cat: ['network', 'security'],
        period: '2025',
        severity: 'MEDIUM',
        tools: ['FortiGate', 'IPv4 Policy', 'TCP Service', 'Policy Order'],
        summary:
            '운영서버 접근을 위한 출발지·도착지·서비스 포트·스케줄·정책 순서 기준을 정리해 방화벽 정책 생성 절차를 표준화했습니다.',
        impact: '정책 생성 시 누락·순서 오류를 줄이는 운영 가이드 확보',
    },
    {
        id: 'CASE-007',
        title: '임직원 보안 가이드북 및 SESP 보안 교육자료 제작',
        cat: ['security'],
        period: '2024.10',
        severity: 'MEDIUM',
        tools: ['Canva', 'ISMS', 'SESP', 'DRM', 'DLP'],
        summary:
            'PC 보안, 업무환경 보안, DRM, 매체 승인, 파일 반출, 출력 워터마크, 외부 네트워크 접근 안내 등 임직원 대상 보안 인식 제고 자료를 제작했습니다.',
        impact: '신규 입사자 및 임직원의 보안 솔루션 이해도와 예외처리 신청 프로세스 인지 강화',
    },
    {
        id: 'CASE-008',
        title: '그룹웨어 회의실 예약 시스템 개선 기획',
        cat: ['ops'],
        period: '2025',
        severity: 'LOW',
        tools: ['Groupware', 'Process Design', 'Resource Management'],
        summary:
            '후너스빌딩 실제 회의실 구성에 맞춰 회의실 정보를 정비하고, 다날핀테크·페이프로토콜·제프 3개 법인 간 통합 예약 DB 연동을 기획했습니다.',
        impact: '예약 충돌 방지 및 공유 자원 운영 효율 개선 방향 도출',
    },
    {
        id: 'CASE-009',
        title: '근태관리대장 Excel 자동화 운영 매뉴얼',
        cat: ['ops'],
        period: '2025',
        severity: 'LOW',
        tools: ['Excel', 'VBA', 'S1ESP', 'Attendance Data'],
        summary:
            '근태 Raw 데이터 자동 불러오기, DB 시트 누적, 출결부 자동 업데이트, 개인별/전체 근태 분석 기능을 갖춘 근태관리대장 사용법을 문서화했습니다.',
        impact: '월별 근태 데이터 처리와 분석 업무의 반복 작업 감소',
    },
    {
        id: 'CASE-010',
        title: 'PayProtocol GitBook Help Center 웹페이지 구축',
        cat: ['ops', 'content'],
        period: '2025.02~05',
        severity: 'LOW',
        tools: ['GitBook', 'Figma', 'Canva', 'Notion'],
        summary:
            'card.payprotocol.io 및 help.payprotocol.io GitBook 웹페이지 개발과 콘텐츠 구성을 100% 담당했습니다. 카드 서비스 소개, 사용법, FAQ, 사용자 안내 문서를 서비스 흐름에 맞춰 정리했습니다.',
        impact: '사용자 가이드 접근성 향상 및 서비스 안내 체계 구축',
    },
    {
        id: 'CASE-011',
        title: 'Paycoin YouTube 채널 운영 및 영상 콘텐츠 제작',
        cat: ['content'],
        period: '2025',
        severity: 'LOW',
        tools: ['YouTube', 'Canva', 'Video Editing', 'Shorts'],
        summary:
            'Paycoin 유튜브 채널을 직접 관리하며 쇼츠 영상과 16:9 형식의 안내·홍보 영상을 포함해 약 24편의 영상 제작 및 편집에 참여했습니다.',
        impact: '복잡한 서비스 기능을 일반 사용자가 이해하기 쉬운 영상 콘텐츠로 전환',
    },
];
const runbooks = {
    'ESTsecurity EP 기술지원': [
        'ESTsecurity Partner Engineer Training Portal',
        'ASM Linux DB 이관 및 폐쇄망 구축 가이드',
        'ASM6 Kubernetes 신규 구축·검증 가이드',
        'ASM 서버 IP 변경 및 통신 점검 가이드',
        '알약 for Linux 랜섬웨어 기능 실습 가이드',
        '사용자 정의 보고서·SIEM SQL 작성 사례',
    ],
    'AI LAB Runbooks': [
        'AI Packet Traffic Risk Reviewer Runbook',
        'AI Firewall Policy Risk Reviewer Runbook',
        'AI-Powered IT Asset Management System Runbook',
        'AI WMS QR Asset Management System Runbook',
    ],
    '보안·네트워크': [
        'Fortigate VPN계정 생성 가이드',
        'Fortigate UTM 정책 생성 매뉴얼',
        'FortiClient VPN BO 연결 매뉴얼',
        'FortiClient VPN 재택 원격 연결 매뉴얼',
        'OpenConnect VPN 연결 가이드',
        'OpenConnect VPN RDP 연결 가이드',
        'RDP 원격 접속 세팅 - macOS',
        'PCI BO 접속 매뉴얼',
        'Windows Hosts 파일 수정 가이드',
    ],
    '보안솔루션·교육': [
        '임직원 보안 가이드북',
        'PC보안 가이드북 / SESP',
        'Payprotocol DRM 매뉴얼',
        '보안솔루션 설치 매뉴얼',
        '신규 입사자 보안 솔루션 OJT 자료',
    ],
    '서버·인프라': [
        '리눅스 OS 보안설정 가이드',
        '서버 긴급 복구 보고서',
        '10.10.30.30 서버 점검 보고서',
        'FortiGate L4 분리 및 무중단 배포 보고',
        '서버 로드밸런싱 작업 보고',
    ],
    'IT 운영·사용자지원': [
        '신규 PC 세팅 매뉴얼',
        '복합기 사용 매뉴얼 (Apeos C3567)',
        'Google Gmail 데이터 백업 안내',
        'Gmail 백업 파일(mbox) 복원 안내',
        '근태관리대장 사용 매뉴얼 v1.0',
        '그룹웨어 회의실 예약 시스템 개선 기획서',
    ],
    'Paycoin 콘텐츠·GitBook': [
        'PayProtocol Card GitBook 웹페이지 구축',
        'PayProtocol Help Center GitBook 웹페이지 구축',
        'Paycoin YouTube 채널 운영',
        'Paycoin Shorts 영상 제작',
        'Paycoin 16:9 가이드 영상 제작',
        '서비스 FAQ 및 사용자 가이드 콘텐츠 구성',
    ],
};
const skills = [
    [
        'Endpoint Security Technical Support',
        'ASM·ALYac·PMS·IA·EDR 구축·운영 지원, 로그·통신·서비스·정책 상태 기반 장애 분석과 고객·파트너 커뮤니케이션',
        94,
    ],
    [
        'ASM Server / Database Operations',
        'Windows·Rocky Linux ASM 설치, MariaDB 백업·복원·DB 이관, 파일셋 업데이트, IP·포트·인증서 변경과 사후 검증',
        92,
    ],
    [
        'Linux / MariaDB Troubleshooting',
        'Rocky Linux 서비스·프로세스·디스크·로그 점검, MariaDB 조회·복구, 설정 파일과 네트워크 통신을 연결한 원인 분석',
        90,
    ],
    [
        'ASM6 / Kubernetes Validation',
        'K3s·Kubernetes Pod/Service, Salt schedule·state, MariaDB 데이터와 업데이터 로그를 활용한 신규 아키텍처 설치 검증',
        84,
    ],
    [
        'SQL Reporting / SIEM Integration',
        '사용자·자산·설치 소프트웨어·악성코드 이력 조회, 검색 조건과 탐지 유무를 반영한 MariaDB 사용자 정의 보고서·View 작성',
        89,
    ],
    [
        'Technical Training / Documentation',
        '파트너 엔지니어 교육, Notion 기술교육 포털, 폐쇄망 구축·DB 이관·점검·로그 수집 Runbook과 고객 회신 템플릿 제작',
        94,
    ],
    ['FortiGate / Firewall', '방화벽 정책, VIP, NAT, SSL VPN, 로드밸런싱, 정책 우선순위 기반 트래픽 분석', 88],
    ['Endpoint / IT Operations', 'EPP·DRM 보안솔루션, Google Workspace, 계정·권한·IT 자산과 사용자 지원 운영', 84],
    [
        'AI-assisted Prototyping',
        'ChatGPT·Claude·Python·Streamlit·HTML을 활용한 보안 운영 자동화 도구, WMS·자산관리 웹앱과 문서 산출물 제작',
        90,
    ],
];

const linkMap = {
    'ESTsecurity Partner Engineer Training Portal': 'https://est-tech.notion.site/EST-SECURITY-386fe935d7a78059aecafce8bc5c430b?pvs=74',
    'AI Firewall Policy Risk Reviewer Runbook': './pdf/AI_Firewall_Policy_Risk_Reviewer_Runbook.pdf',
    'AI-Powered IT Asset Management System Runbook': './pdf/AI_Powered_IT_Asset_Management_System_Runbook.pdf',
    'AI WMS QR Asset Management System Runbook': './pdf/AI_WMS_QR_Asset_Management_System_Runbook.pdf',
    'Fortigate VPN계정 생성 가이드': './pdf/Fortigate_VPN계정_생성_가이드.pdf',
    'Fortigate UTM 정책 생성 매뉴얼': './pdf/Fortigate_UTM_정책_생성_메뉴얼_.pdf',
    'FortiClient VPN BO 연결 매뉴얼': './pdf/FortiClient_(VPN)_BO연결_메뉴얼_.pdf',
    'FortiClient VPN 재택 원격 연결 매뉴얼': './pdf/FortiClient_(VPN)_재택_원격_연결_메뉴얼_.pdf',
    'OpenConnect VPN 연결 가이드': './pdf/OpenConnect(VPN)_연결_가이드.pdf',
    'OpenConnect VPN RDP 연결 가이드': './pdf/OpenConnect(VPN)_RDP연결_가이드_.pdf',
    'RDP 원격 접속 세팅 - macOS': './pdf/RDP(원격_접속_세팅)_-_MAC_OS_.pdf',
    'PCI BO 접속 매뉴얼': './pdf/_PCI_BO_접속_메뉴얼_.pdf',
    'Windows Hosts 파일 수정 가이드': './pdf/Windows_Hosts_파일_수정_가이드_(그룹웨어_접속_방법_안내)_.pdf',
    '임직원 보안 가이드북': './pdf/임직원_보안_가이드북_인사총무팀_홍성원.pdf',
    'PC보안 가이드북 / SESP': './pdf/PC보안_가이드북_ESP_인사총무팀_홍성원.pdf',
    'Payprotocol DRM 매뉴얼': './pdf/Payprotocol_DRM_메뉴얼_.pdf',
    '보안솔루션 설치 매뉴얼': './pdf/보안솔루션_설치_메뉴얼.pdf',
    '신규 입사자 보안 솔루션 OJT 자료': './pdf/보안솔루션_설치_메뉴얼.pdf',
    '리눅스 OS 보안설정 가이드': './pdf/리눅스OS_보안설정_가이드(홍성원).pdf',
    '서버 긴급 복구 보고서': './pdf/서버_긴급_복구_보고서_(PowerEdge_R450__Rocky_Linux_8.6epp_서버).pdf',
    '10.10.30.30 서버 점검 보고서': './pdf/10.10.30.30_서버_점검_보고서.pdf',
    'FortiGate L4 분리 및 무중단 배포 보고': './pdf/FortiGate_기반L4분리및무중단배포작업.pdf',
    '서버 로드밸런싱 작업 보고': './pdf/서버로드밸런싱_작업_인사총무팀_홍성원.pdf',
    '신규 PC 세팅 매뉴얼': './pdf/신규_PC_세팅_매뉴얼_.pdf',
    '복합기 사용 매뉴얼 (Apeos C3567)': './pdf/복합기_사용_메뉴얼_(Apeos_C3567)_.pdf',
    'Google Gmail 데이터 백업 안내': './pdf/Google_Gmail(지메일)_데이터_백업_안내.pdf',
    'Gmail 백업 파일(mbox) 복원 안내': './pdf/Gmail_백업_파일(mbox)_복원_안내.pdf',
    '근태관리대장 사용 매뉴얼 v1.0': './pdf/근태관리대장_사용_매뉴얼_v1.0.pdf',
    '그룹웨어 회의실 예약 시스템 개선 기획서': './pdf/그룹웨어_회의실_예약_시스템_개선_기획서_.pdf',
    'PayProtocol Card GitBook 웹페이지 구축': 'https://card.payprotocol.io/',
    'PayProtocol Help Center GitBook 웹페이지 구축': 'https://help.payprotocol.io/',
};
function renderRunbookItem(it, i) {
    const href = linkMap[it];
    const num = `<span class="font-mono text-[10px] text-dim">${String(i + 1).padStart(2, '0')}</span>`;
    if (href) {
        return `<li class="row-hover py-2 px-2 text-sm"><a class="flex gap-3 items-start text-fg/75 hover:text-accent transition" href="${href}" target="_blank" rel="noopener">${num}<span>${it}</span><span class="ml-auto font-mono text-[10px] text-accent/70">OPEN</span></a></li>`;
    }
    return `<li class="row-hover flex gap-3 py-2 px-2 text-sm opacity-70">${num}<span class="text-fg/75">${it}</span><span class="ml-auto font-mono text-[10px] text-dim">NO PDF</span></li>`;
}
function sevClass(s) {
    return s === 'CRITICAL'
        ? 'text-accent3'
        : s === 'HIGH'
          ? 'text-accent2'
          : s === 'MEDIUM'
            ? 'text-accent4'
            : 'text-mid';
}
function renderProjects() {
    const grid = document.getElementById('projectGrid');

    grid.innerHTML = projects
        .map((p, i) => {
            const demoButton = p.demo
                ? `<a href="${p.demo}" target="_blank" rel="noopener" class="px-3 py-2 border border-accent/30 bg-accent/10 text-accent text-xs font-mono hover:bg-accent hover:text-ink transition">OPEN</a>`
                : '';

            const pdfButton = p.pdf
                ? `<a href="${p.pdf}" target="_blank" rel="noopener" class="px-3 py-2 border border-accent4/30 bg-accent4/10 text-accent4 text-xs font-mono hover:bg-accent4 hover:text-ink transition">PDF</a>`
                : '';

            const codeButton = p.code
                ? `<a href="${p.code}" target="_blank" rel="noopener" class="px-3 py-2 border border-line2 text-mid text-xs font-mono hover:border-accent hover:text-accent transition">CODE</a>`
                : '';

            return `<article class="project-card reveal corner border border-line bg-surface p-6 hover:bg-surface2 transition-colors ${
                i < 4 ? 'col-span-12 md:col-span-6 lg:col-span-3' : 'col-span-12 md:col-span-6 lg:col-span-4'
            }" data-cat="${p.cat.join(' ')}" data-search="${(p.title + p.summary + p.tools.join(' ') + p.impact).toLowerCase()}">
                <span class="c1"></span>
                <span class="c2"></span>

                <div class="flex items-center justify-between mb-4">
                    <span class="font-mono text-[10px] text-dim uppercase tracking-widest">// ${p.id}</span>
                    <span class="font-mono text-[10px] ${sevClass(p.severity)}">◆ ${p.severity}</span>
                </div>

                <div class="font-mono text-[11px] text-accent mb-2">${p.period}</div>

                <h3 class="font-bold text-fg leading-tight mb-4 ${i < 4 ? 'text-2xl' : 'text-xl'}">
                    ${p.title}
                </h3>

                <p class="text-mid text-sm leading-7 mb-5">
                    ${p.summary}
                </p>

                <div class="flex flex-wrap gap-1.5 mb-5">
                    ${p.tools
                        .map(
                            (t) =>
                                `<span class="font-mono text-[10px] px-2 py-1 border border-line2 text-mid">${t}</span>`
                        )
                        .join('')}
                </div>

                <div class="border-l-2 border-accent bg-accent/5 p-3 text-sm text-fg/75 leading-6 mb-5">
                    <span class="font-mono text-accent">→</span> ${p.impact}
                </div>

                <div class="flex flex-wrap gap-2">
                    ${demoButton}
                    ${codeButton}
                    ${pdfButton}
                </div>
            </article>`;
        })
        .join('');

    setTimeout(initReveal, 0);
}
function renderRunbooks() {
    const grid = document.getElementById('runbookGrid');
    grid.innerHTML = Object.entries(runbooks)
        .map(
            ([cat, items], idx) =>
                `<details ${idx === 0 ? 'open' : ''} class="reveal col-span-12 md:col-span-6 lg:col-span-3 corner border border-line bg-surface p-6"><span class="c1"></span><span class="c2"></span><summary class="flex items-start justify-between gap-4"><div><div class="font-mono text-[10px] uppercase tracking-widest text-accent">runbook category</div><h3 class="mt-2 text-xl font-bold text-fg">${cat}</h3></div><div class="flex items-center gap-2"><span class="font-mono text-[11px] text-dim">${items.length}</span><span class="chev font-mono text-accent">›</span></div></summary><ul class="mt-5 pt-4 border-t border-line2 space-y-1">${items.map((it, i) => renderRunbookItem(it, i)).join('')}</ul></details>`
        )
        .join('');
}
function renderSkills() {
    document.getElementById('skillList').innerHTML = skills
        .map(
            ([name, note, level]) =>
                `<div class="row-hover border border-line bg-surface p-4 grid md:grid-cols-12 gap-4 items-center"><div class="md:col-span-3 font-bold text-fg">${name}</div><div class="md:col-span-6 text-sm text-mid leading-6">${note}</div><div class="md:col-span-3 flex items-center gap-3"><div class="h-1.5 bg-line2 flex-1 overflow-hidden"><div class="h-full bg-accent" style="width:${level}%"></div></div><span class="font-mono text-xs text-accent w-9 text-right">${level}</span></div></div>`
        )
        .join('');
}
function initReveal() {
    const io = new IntersectionObserver(
        (entries) =>
            entries.forEach((e) => {
                if (e.isIntersecting) e.target.classList.add('in');
            }),
        { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}
renderProjects();
renderRunbooks();
renderSkills();
initReveal();
const filters = document.querySelectorAll('.tag-filter');
const search = document.getElementById('projectSearch');
let activeFilter = 'all';
function applyFilter() {
    const q = search.value.toLowerCase();
    document.querySelectorAll('.project-card').forEach((card) => {
        const cats = card.dataset.cat;
        const txt = card.dataset.search;
        const okFilter = activeFilter === 'all' || cats.includes(activeFilter);
        const okSearch = !q || txt.includes(q);
        card.classList.toggle('hide', !(okFilter && okSearch));
    });
}
filters.forEach((btn) =>
    btn.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        applyFilter();
    })
);
search.addEventListener('input', applyFilter);
